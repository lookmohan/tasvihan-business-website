import {
Request,
Response,
NextFunction
} from "express";


import {
createContactMessage
} from "./contact.service";



export const sendMessage = async(
req:Request,
res:Response,
next:NextFunction
)=>{


try{


const data =
await createContactMessage(
req.body
);



res.status(201).json({

success:true,

message:"Message sent successfully",

data

});


}
catch(error){

next(error);

}


};