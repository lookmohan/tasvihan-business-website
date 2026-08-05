export interface RegisterDto {

name:string;

email:string;

password:string;

}

export interface LoginDto {
  email: string;
  password: string;
}

export interface JwtPayload {
  id: string;
  email: string;
  role: string;
}