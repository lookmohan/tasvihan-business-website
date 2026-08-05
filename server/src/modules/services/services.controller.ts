import {
Request,
Response,
NextFunction
} from "express";


import {

createService,
getAllServices,
getActiveServices,
getServiceById,
updateService,
deleteService

} from "./services.service";





export const create =
async(
req:Request,
res:Response,
next:NextFunction
)=>{


try{


const service =
await createService(req.body);



res.json({

success:true,

message:"Service created successfully",

data:service

});


}
catch(error){

next(error);

}


};







export const getAll =
async(
req:Request,
res:Response,
next:NextFunction
)=>{


try{


const services =
await getAllServices();



res.json({

success:true,

data:services

});


}
catch(error){

next(error);

}


};







export const getPublic =
async(
req:Request,
res:Response,
next:NextFunction
)=>{


try{


const services =
await getActiveServices();



res.json({

success:true,

data:services

});


}
catch(error){

next(error);

}


};







export const getOne =
async(
req:Request,
res:Response,
next:NextFunction
)=>{


try{


const service =
await getServiceById(
req.params.id
);



res.json({

success:true,

data:service

});


}
catch(error){

next(error);

}


};







export const update =
async(
req:Request,
res:Response,
next:NextFunction
)=>{


try{


const service =
await updateService(

req.params.id,

req.body

);



res.json({

success:true,

message:"Service updated successfully",

data:service

});


}
catch(error){

next(error);

}


};







export const remove =
async(
req:Request,
res:Response,
next:NextFunction
)=>{


try{


await deleteService(
req.params.id
);



res.json({

success:true,

message:"Service deleted successfully"

});


}
catch(error){

next(error);

}


};

export const getOnePublic = async(
req:Request,
res:Response,
next:NextFunction
)=>{

try{

const service =
await prisma.service.findUnique({

where:{
slug:req.params.slug,
isActive:true
}

});


if(!service){

return res.status(404).json({

success:false,
message:"Service not found"

});

}


res.json({

success:true,
data:service

});


}
catch(error){

next(error);

}

};