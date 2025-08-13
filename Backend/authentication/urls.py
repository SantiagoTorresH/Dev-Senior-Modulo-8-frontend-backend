from django.urls import path
from . import views

urlpatterns = [
    path('register/', views.register, name='register'),
    path('login/', views.login, name='login'),
    path('profile/', views.profile, name='profile'),
    path('refresh-token/', views.RefreshTokenView.as_view()),
]



# urlpatterns = [
#     path('login/', views.LoginView.as_view()),
#     path('refresh-token/', views.RefreshTokenView.as_view()),
# ]