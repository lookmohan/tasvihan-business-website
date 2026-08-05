import { prisma } from "../../lib/prisma";


export const getAllContactMessages = async()=>{

    return prisma.contactMessage.findMany({

        orderBy:{
            createdAt:"desc"
        }

    });

};



export const getAllServiceEnquiries = async()=>{

    return prisma.serviceEnquiry.findMany({

        orderBy:{
            createdAt:"desc"
        }

    });

};



export const updateContactStatus = async(
    id:string,
    status:"PENDING"|"CONTACTED"|"CLOSED"
)=>{

    return prisma.contactMessage.update({

        where:{
            id
        },

        data:{
            status
        }

    });

};



export const updateServiceStatus = async(
    id:string,
    status:"PENDING"|"CONTACTED"|"CLOSED"
)=>{

    return prisma.serviceEnquiry.update({

        where:{
            id
        },

        data:{
            status
        }

    });

}; 