import { ReactNode } from "react";
import clsx from "clsx";


interface ButtonProps {


children: ReactNode;

variant?: 
"primary" |
"secondary" |
"accent";


className?: string;


onClick?:()=>void;


type?: 
"button" |
"submit";


}


const Button = ({

children,

variant="primary",

className,

onClick,

type="button"

}:ButtonProps)=>{


return (


<button

type={type}

onClick={onClick}

className={clsx(

`
inline-flex
items-center
justify-center
gap-2

rounded-xl

px-6
py-3

text-sm
font-semibold

transition-all
duration-300

sm:px-8
sm:py-4
sm:text-base

hover:-translate-y-1

`,



variant==="primary" &&

`
bg-blue-900
text-white

hover:bg-blue-950

shadow-sm

`,




variant==="secondary" &&

`
border
border-slate-300

bg-white

text-slate-900

hover:bg-slate-100

`,




variant==="accent" &&

`
bg-amber-500

text-white

hover:bg-amber-600

`,



className

)}

>


{children}


</button>


);


};



export default Button;