import {
Request,
Response,
NextFunction
} from "express";


import {

getDashboardStats,
getAllMessages,
updateMessageStatus,
getAllServiceEnquiries,
updateServiceEnquiryStatus

} from "./admin.service";





export const dashboard = async(
req:Request,
res:Response,
next:NextFunction
)=>{


try{


const data =
await getDashboardStats();



res.json({

success:true,

data

});


}
catch(error){

next(error);

}


};







export const messages = async(
req:Request,
res:Response,
next:NextFunction
)=>{


try{


const data =
await getAllMessages();



res.json({

success:true,

data

});


}
catch(error){

next(error);

}


};







export const changeMessageStatus = async(
req:Request,
res:Response,
next:NextFunction
)=>{


try{


const data =
await updateMessageStatus(

req.params.id,

req.body.status

);



res.json({

success:true,

message:"Message status updated",

data

});


}
catch(error){

next(error);

}


};







export const enquiries = async(
req:Request,
res:Response,
next:NextFunction
)=>{


try{


const data =
await getAllServiceEnquiries();



res.json({

success:true,

data

});


}
catch(error){

next(error);

}


};







export const changeEnquiryStatus = async(
req:Request,
res:Response,
next:NextFunction
)=>{


try{


const data =
await updateServiceEnquiryStatus(

req.params.id,

req.body.status

);



res.json({

success:true,

message:"Enquiry status updated",

data

});


}
catch(error){

next(error);

}


};