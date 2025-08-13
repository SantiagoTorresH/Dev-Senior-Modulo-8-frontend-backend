import axios from "axios" 
const API_URL = import.meta.env.VITE_API_URL || "http://localhost:8000/api";


const getAuthHeaders = () => {
    const token = localStorage.getItem("access_token"); 
    return token ? {'Authorization': 'Bearer ${token} '} : {}
}

//config.headers => { 'content-type': 'aplication/json'}
// config.headers = { ...config.bearers, ...getAuthHeaders()} => {'Content-Type': 'application/json, 'Authorization': bearer jws[dfdfsfhsdlkfsdfjfsjdsjf]}

const handleError = (error) => {
    const errorMessage = error.response.data.detail || error.response.data.error ||
                        error.message || "Ha ocurrido un error en el consumo de la API";
    throw new Error(errorMessage);
}

//Authenticarion service 

export const authAPI = {
    login: async (email, password ) => {
        try{
            const response = await axios.post(`${API_URL}/auth/login`,
                {
                    email,
                    password
                })

            if(response.data.tokens.acces){
                localStorage.setItem("access_token", response.data.tokens.access)
            }   

            if(response.data.tokens.refresh){
                localStorage.setItem("access_token", response.data.tokens.refresh)
            }   
        return response.data; 

        }catch(error){
            handleError(error); 
        }
    },

    register: async (userData) => {
        try{
            const response = await axios.post(`${API_URL}/auth/register`, userData)

            if(response.data.tokens.acces){
                localStorage.setItem("access_token", response.data.tokens.access)
            }   

            if(response.data.tokens.refresh){
                localStorage.setItem("access_token", response.data.tokens.refresh)
            }   
        return response.data; 

        }catch(error){
            handleError(error); 
        }

    }

}

export const taskAPI = {
    getTasks: async () => {
        try{
            
            const response = await axios.get(`${API_URL}/tasks`, {headers: getAuthHeaders});
            return response.data; 
        }catch(error){
            handleError(error)
        }
    },

    createTasks: async (taskData) => {
        try{
            const headersValues = {'content-Type': 'application/json', ...getAuthHeaders() };
            const response = await axios.post(`${API_URL}/tasks`, taskData, {headers: headersValues});           
            return response.data; 
        }catch(error){
            handleError(error)
        }
    },

    uptdateTasks: async (taskId, taskData) => {
        try{
            const response = await axios.put(`${API_URL}/task/${taskId}`, taskData, {headers: getAuthHeaders()})
            return response.data;
        }catch(error){
            handleError(error)
        }
    }
}

/// ------------------
const api = axios.create({
  baseURL: 'https://tu-api.localhost',
  headers: {
    'Content-Type': 'application/json',
  },
});

// Agrega la función refreshToken
const refreshToken = async () => {
  try {
    const response = await api.post('/token/refresh/', {
      refresh: localStorage.getItem('refresh_token'),
    });
    const newAccessToken = response.data.access;
    localStorage.setItem('access_token', newAccessToken);
    return newAccessToken;
  } catch (error) {
    console.error(error);
  }
};

// Agrega la función getAccessToken
const getAccessToken = async () => {
  const accessToken = localStorage.getItem('access_token');
  if (!accessToken) {
    const newAccessToken = await refreshToken();
    return newAccessToken;
  }
  return accessToken;
};

// Agrega la función apiClient
const apiClient = async (url, options) => {
  const accessToken = await getAccessToken();
  const headers = {
    ...options.headers,
    Authorization: `Bearer ${accessToken}`,
  };
  return api(url, { ...options, headers });
};

// Exporta la función apiClient
export default apiClient;


