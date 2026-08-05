export interface CreateServiceDto {

    title:string;

    slug:string;

    description:string;

    category:string;

    price?:string;

    image?:string;

}



export interface UpdateServiceDto {

    title?:string;

    slug?:string;

    description?:string;

    category?:string;

    price?:string;

    image?:string;

    isActive?:boolean;

}