import {
prisma
} from "../../lib/prisma";

import type {
CreateServiceDto,
UpdateServiceDto
} from "./services.types";




export const createService =
async(
data:CreateServiceDto
)=>{


return await prisma.service.create({

data

});


};





export const getAllServices =
async()=>{


return await prisma.service.findMany({

orderBy:{
createdAt:"desc"
}

});


};





export const getActiveServices =
async()=>{


return await prisma.service.findMany({

where:{
isActive:true
},

orderBy:{
createdAt:"desc"
}

});


};





export const getServiceById =
async(
id:string
)=>{


return await prisma.service.findUnique({

where:{
id
}

});


};





export const updateService =
async(
id:string,
data:UpdateServiceDto
)=>{


return await prisma.service.update({

where:{
id
},

data

});


};





export const deleteService =
async(
id:string
)=>{


return await prisma.service.delete({

where:{
id
}

});


};