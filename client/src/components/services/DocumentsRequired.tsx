import {
  FileCheck
} from "lucide-react";

import type {ServiceData} from "../../data/services";


interface Props{
  service:ServiceData;
}



export default function DocumentsRequired({
  service
}:Props){


return(


<section
className="
py-16
sm:py-20
lg:py-24
bg-white
"
>


<div className="container-custom">



<div
className="
max-w-3xl
mx-auto
text-center
"
>


<span
className="
inline-flex
rounded-full
bg-amber-100
px-4
py-2
text-sm
font-semibold
text-amber-700
"
>

Documents

</span>



<h2
className="
mt-5
text-3xl
sm:text-4xl
font-bold
text-slate-900
"
>

Documents Required

</h2>



<p
className="
mt-5
text-slate-600
leading-7
"
>

Keep these documents ready for a smooth and
faster service process.

</p>


</div>





<div
className="
mt-10
grid
grid-cols-1
sm:grid-cols-2
lg:grid-cols-3
gap-5
"
>


{
service.documents.map((doc,index)=>(


<div

key={index}

className="
flex
items-center
gap-4

rounded-2xl

border
border-slate-100

bg-slate-50

p-5

transition
hover:bg-white
hover:shadow-lg
"
>


<div
className="
h-10
w-10
rounded-xl
bg-amber-100
flex
items-center
justify-center
text-amber-600
shrink-0
"
>

<FileCheck size={22}/>

</div>



<p
className="
text-slate-700
font-medium
"
>

{doc}

</p>



</div>


))
}



</div>



</div>


</section>


)

}