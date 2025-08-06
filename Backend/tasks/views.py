from rest_framework import status
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from rest_framework.pagination import PageNumberPagination
from django.shortcuts import get_object_or_404
from .models import Task
from .serializers import TaskSerializer, TaskCreateUpdateSerializer


class TaskPagination(PageNumberPagination):
    page_size = 10
    page_size_query_param = 'page_size'
    max_page_size = 100


@api_view(['GET', 'POST'])
@permission_classes([IsAuthenticated])
def task_list_create(request):
    """
    List all tasks for the authenticated user or create a new task
    """
    if request.method == 'GET':
        # Filter tasks by the authenticated user
        tasks = Task.objects.filter(user=request.user)

        # Optional filtering by status and priority
        status_filter = request.query_params.get('status', None)
        priority_filter = request.query_params.get('priority', None)

        if status_filter:
            tasks = tasks.filter(status=status_filter)
        if priority_filter:
            tasks = tasks.filter(priority=priority_filter)

        # Pagination
        paginator = TaskPagination()
        page = paginator.paginate_queryset(tasks, request)
        if page is not None:
            serializer = TaskSerializer(page, many=True)
            return paginator.get_paginated_response(serializer.data)

        serializer = TaskSerializer(tasks, many=True)
        return Response(serializer.data, status=status.HTTP_200_OK)

    elif request.method == 'POST':
        serializer = TaskCreateUpdateSerializer(data=request.data)
        if serializer.is_valid():
            # Set the user to the current authenticated user
            task = serializer.save(user=request.user)
            return Response(TaskSerializer(task).data, status=status.HTTP_201_CREATED)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


@api_view(['GET', 'PUT', 'DELETE'])
@permission_classes([IsAuthenticated])
def task_detail(request, pk):
    """
    Retrieve, update or delete a task instance
    """
    task = get_object_or_404(Task, pk=pk, user=request.user)

    if request.method == 'GET':
        serializer = TaskSerializer(task)
        return Response(serializer.data, status=status.HTTP_200_OK)

    elif request.method == 'PUT':
        serializer = TaskCreateUpdateSerializer(task, data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response(TaskSerializer(task).data, status=status.HTTP_200_OK)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

    elif request.method == 'DELETE':
        task.delete()
        return Response({'message': 'Task deleted successfully'}, status=status.HTTP_204_NO_CONTENT)


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def task_stats(request):
    """
    Get task statistics for the authenticated user
    """
    user_tasks = Task.objects.filter(user=request.user)

    stats = {
        'total_tasks': user_tasks.count(),
        'pending_tasks': user_tasks.filter(status='pending').count(),
        'in_progress_tasks': user_tasks.filter(status='in_progress').count(),
        'completed_tasks': user_tasks.filter(status='completed').count(),
        'high_priority_tasks': user_tasks.filter(priority='high').count(),
        'medium_priority_tasks': user_tasks.filter(priority='medium').count(),
        'low_priority_tasks': user_tasks.filter(priority='low').count(),
    }

    return Response(stats, status=status.HTTP_200_OK)
