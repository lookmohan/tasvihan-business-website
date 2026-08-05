import { prisma } from "../../lib/prisma";



export const createServiceEnquiry = async(
data:any
)=>{


return await prisma.serviceEnquiry.create({

data:{

fullName:data.fullName,

email:data.email,

phone:data.phone,

service:data.service,

company:data.company,

message:data.message

}

});


};





export const getServiceEnquiries = async()=>{


return await prisma.serviceEnquiry.findMany({

orderBy:{
createdAt:"desc"
}

});


};