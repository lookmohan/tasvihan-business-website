import type {ServiceData} from "../../data/services";


interface Props{
service:ServiceData;
}



export default function AboutService({
service
}:Props){


return(


<section
className="
py-16
sm:py-20
lg:py-24
bg-slate-50
"
>


<div
className="
container-custom
"
>


<div
className="
max-w-4xl
mx-auto
"
>


<div
className="
rounded-3xl
bg-white
border
border-slate-100
p-6
sm:p-8
lg:p-10
shadow-sm
"
>


<h2
className="
text-3xl
sm:text-4xl
font-bold
text-slate-900
"
>

About This Service

</h2>



<p
className="
mt-6
text-slate-600
leading-8
text-base
sm:text-lg
whitespace-pre-line
"
>

{service.about}

</p>



</div>


</div>


</div>


</section>


)


}