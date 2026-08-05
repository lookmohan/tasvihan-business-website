import {
Request,
Response,
NextFunction
} from "express";


import {
createServiceEnquiry,
getServiceEnquiries
} from "./enquiry.service";





export const sendEnquiry = async(
req:Request,
res:Response,
next:NextFunction
)=>{


try{


const data =
await createServiceEnquiry(
req.body
);



res.status(201).json({

success:true,

message:"Service enquiry submitted successfully",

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
await getServiceEnquiries();



res.json({

success:true,

data

});


}
catch(error){

next(error);

}


};