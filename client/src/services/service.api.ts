import api from "./api";


export const getServices = async()=>{

const response =
await api.get("/services/public");

return response.data;

};



export const getServiceBySlug = async(
slug:string
)=>{

const response =
await api.get(`/services/public/${slug}`);

return response.data;

};