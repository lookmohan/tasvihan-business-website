import AppError from "../../utils/AppError";

import {
comparePassword,
hashPassword
} from "../../utils/password";

import {
generateToken
} from "../../utils/jwt";

import {
findAdminByEmail,
createAdmin
} from "./auth.repository";

import type {
LoginDto,
RegisterDto
} from "./auth.types";



export const registerUser = async(
data:RegisterDto
)=>{


const existingAdmin =
await findAdminByEmail(
data.email
);



if(existingAdmin){

throw new AppError(
"Email already registered",
409
);

}



const hashedPassword =
await hashPassword(
data.password
);



const admin =
await createAdmin(
data,
hashedPassword
);



const token =
generateToken({

id:admin.id,
email:admin.email,
role:"ADMIN"

});



return {

token,

admin:{
    id:admin.id,
    name:admin.name,
    email:admin.email
}

};


};





export const loginUser = async(
data:LoginDto
)=>{


const admin =
await findAdminByEmail(
data.email
);



if(!admin){

throw new AppError(
"Invalid email or password",
401
);

}



const validPassword =
await comparePassword(
data.password,
admin.password
);



if(!validPassword){

throw new AppError(
"Invalid email or password",
401
);

}



const token =
generateToken({

id:admin.id,
email:admin.email,
role:"ADMIN"

});



return {

token,

admin:{
    id:admin.id,
    name:admin.name,
    email:admin.email
}
}
};