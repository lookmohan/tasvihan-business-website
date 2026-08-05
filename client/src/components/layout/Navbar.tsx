import {
useState
} from "react";

import {
Menu,
X,
ChevronDown
} from "lucide-react";

import {
Link
} from "react-router-dom";

import {
motion,
AnimatePresence
} from "framer-motion";


const Navbar = () => {


const [open,setOpen] = useState(false);

const [serviceOpen,setServiceOpen] = useState(false);



const services=[

{
name:"Accounting Services",
link:"/services/accounting"
},

{
name:"GST Services",
link:"/services/gst"
},

{
name:"Income Tax Services",
link:"/services/income-tax"
},

{
name:"Company Registration",
link:"/services/company-registration"
},

{
name:"Compliance Services",
link:"/services/compliance"
},

{
name:"Business Advisory",
link:"/services/business-advisory"
}

];




const links=[

{
name:"About",
link:"/about"
},

{
name:"Industries",
link:"/industries"
},

{
name:"Process",
link:"/process"
},

{
name:"FAQ",
link:"/faq"
},

{
name:"Contact",
link:"/contact"
}

];





return(


<header

className="
fixed
top-0
left-0
z-50
w-full

bg-white/90
backdrop-blur-lg

border-b
border-slate-200

"

>


<div

className="
container-custom

flex

h-20

items-center

justify-between

"

>



{/* LOGO */}


<Link

to="/"

onClick={()=>setOpen(false)}

className="
flex
flex-col
leading-tight
"

>


<span

className="
text-xl
sm:text-2xl
font-bold
text-blue-900
"

>

Tasvihan

</span>


<span

className="
text-[11px]
sm:text-sm
font-medium
text-amber-500
"

>

Accounting and Legal Solutions

</span>



</Link>







{/* DESKTOP */}


<nav

className="
hidden
lg:flex
items-center
gap-6
xl:gap-8
"

>



<Link

to="/"

className="
text-sm
font-medium
text-slate-700
hover:text-blue-900
transition
"

>

Home

</Link>





{/* SERVICES DROPDOWN */}


<div

className="
relative
"

onMouseEnter={()=>setServiceOpen(true)}

onMouseLeave={()=>setServiceOpen(false)}

>


<button

className="
flex
items-center
gap-1

text-sm
font-medium

text-slate-700

hover:text-blue-900

transition
"

>

Services

<ChevronDown size={16}/>

</button>




<AnimatePresence>


{
serviceOpen &&

<motion.div

initial={{
opacity:0,
y:10
}}

animate={{
opacity:1,
y:0
}}

exit={{
opacity:0,
y:10
}}

transition={{
duration:.2
}}

className="
absolute
top-8
left-0

w-64

rounded-2xl

bg-white

border
border-slate-100

shadow-xl

p-3

"

>


{
services.map(service=>(


<Link

key={service.name}

to={service.link}

className="
block

rounded-xl

px-4
py-3

text-sm

text-slate-700

hover:bg-blue-50

hover:text-blue-900

transition

"

>


{service.name}


</Link>


))
}



</motion.div>

}


</AnimatePresence>



</div>





{
links.map(item=>(


<Link

key={item.name}

to={item.link}

className="
text-sm

font-medium

text-slate-700

hover:text-blue-900

transition
"

>

{item.name}

</Link>


))
}





<Link

to="/contact"

className="
rounded-xl

bg-blue-900

px-5
py-2.5

text-sm

font-semibold

text-white

transition

hover:bg-blue-950

hover:-translate-y-1

"

>

Get Started

</Link>



</nav>








{/* MOBILE BUTTON */}


<button

onClick={()=>setOpen(!open)}

className="
lg:hidden

flex

h-11
w-11

items-center
justify-center

rounded-xl

bg-blue-50

text-blue-900

"

>


{
open

?

<X size={24}/>

:

<Menu size={24}/>

}


</button>



</div>







{/* MOBILE MENU */}


<AnimatePresence>


{
open &&


<motion.div


initial={{
opacity:0,
height:0
}}

animate={{
opacity:1,
height:"auto"
}}

exit={{
opacity:0,
height:0
}}

className="
lg:hidden

overflow-hidden

border-t

border-slate-100

bg-white
"

>


<div

className="
container-custom

flex

flex-col

gap-2

py-5
"

>


<Link

to="/"

onClick={()=>setOpen(false)}

className="
rounded-xl
px-4
py-3
text-sm
font-medium
text-slate-700
hover:bg-slate-50
"

>

Home

</Link>





{/* MOBILE SERVICES */}


<div>


<p

className="
px-4
py-3

text-sm

font-semibold

text-blue-900
"

>

Services

</p>



{
services.map(service=>(


<Link

key={service.name}

to={service.link}

onClick={()=>setOpen(false)}

className="
block

rounded-xl

px-4

py-3

text-sm

text-slate-700

hover:bg-slate-50

"

>

{service.name}

</Link>


))
}


</div>





{
links.map(item=>(


<Link

key={item.name}

to={item.link}

onClick={()=>setOpen(false)}

className="
rounded-xl

px-4

py-3

text-sm

font-medium

text-slate-700

hover:bg-slate-50

"

>

{item.name}

</Link>


))
}






<Link

to="/contact"

onClick={()=>setOpen(false)}

className="
mt-2

rounded-xl

bg-blue-900

px-5

py-3

text-center

text-sm

font-semibold

text-white
"

>

Get Started

</Link>




</div>


</motion.div>


}

</AnimatePresence>



</header>


)

};


export default Navbar;