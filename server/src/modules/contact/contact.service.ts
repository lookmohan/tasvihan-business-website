import {
prisma
} from "../../lib/prisma";



export const createContactMessage = async(
data:any
)=>{


const message =
await prisma.contactMessage.create({

data:{

fullName:data.fullName,

email:data.email,

phone:data.phone,

service:data.service,

message:data.message

}

});


return message;


};