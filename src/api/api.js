import axios from "axios";


// instância do axios
const api = axios.create({
    baseURL: "https://comedouros.onrender.com",
});


// exporta a instância da api para que todos arquivos possam usar para fazer requisições
export default api;