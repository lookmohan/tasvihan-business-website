import { prisma } from "../../lib/prisma";



export const getDashboardStats = async () => {


    const totalMessages =
        await prisma.contactMessage.count();



    const pendingMessages =
        await prisma.contactMessage.count({

            where:{
                status:"PENDING"
            }

        });



    const totalEnquiries =
        await prisma.serviceEnquiry.count();



    const recentMessages =
        await prisma.contactMessage.findMany({

            take:5,

            orderBy:{
                createdAt:"desc"
            },

            select:{
                id:true,
                fullName:true,
                email:true,
                service:true,
                status:true,
                createdAt:true
            }

        });



    return {


        totalMessages,


        pendingMessages,


        totalEnquiries,


        recentMessages


    };


};





export const getAllMessages = async () => {


    return await prisma.contactMessage.findMany({

        orderBy:{
            createdAt:"desc"
        }

    });


};





export const updateMessageStatus = async(
    id:string,
    status:any
)=>{


    return await prisma.contactMessage.update({

        where:{
            id
        },


        data:{
            status
        }

    });


};





export const getAllServiceEnquiries = async()=>{


    return await prisma.serviceEnquiry.findMany({

        orderBy:{
            createdAt:"desc"
        }

    });


};

export const updateServiceEnquiryStatus = async(
    id:string,
    status:any
)=>{


    return await prisma.serviceEnquiry.update({

        where:{
            id
        },


        data:{
            status
        }


    });


};