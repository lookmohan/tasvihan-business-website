import { motion } from "framer-motion";


export const FadeUp = ({children}:any)=>{

return (

<motion.div

initial={{
opacity:0,
y:40
}}

whileInView={{
opacity:1,
y:0
}}

viewport={{
once:true,
amount:0.2
}}

transition={{
duration:0.6,
ease:"easeOut"
}}

>

{children}

</motion.div>

);

};



export const FadeLeft = ({children}:any)=>{

return (

<motion.div

initial={{
opacity:0,
x:-50
}}

whileInView={{
opacity:1,
x:0
}}

viewport={{
once:true
}}

transition={{
duration:0.7
}}

>

{children}

</motion.div>

);

};



export const FadeRight = ({children}:any)=>{

return (

<motion.div

initial={{
opacity:0,
x:50
}}

whileInView={{
opacity:1,
x:0
}}

viewport={{
once:true
}}

transition={{
duration:0.7
}}

>

{children}

</motion.div>

);

};