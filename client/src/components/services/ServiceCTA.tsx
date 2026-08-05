import {
Link
} from "react-router-dom";


export default function ServiceCTA(){


return(


<section
className="
py-16
sm:py-20
"
>


<div className="container-custom">


<div
className="
rounded-3xl
bg-blue-700

px-6
py-10

sm:px-10
sm:py-12

lg:p-16

text-center
"
>


<span
className="
inline-flex
rounded-full
bg-blue-600
px-4
py-2
text-sm
font-semibold
text-blue-100
"
>

Get Started

</span>




<h2
className="
mt-5
text-3xl
sm:text-4xl
font-bold
text-white
"
>

Need Professional Assistance?

</h2>




<p
className="
mt-5
max-w-2xl
mx-auto
text-blue-100
leading-7
"
>

Our experts are ready to help your business
with reliable accounting, taxation and compliance solutions.

</p>




<Link

to="/contact"

className="
inline-flex
mt-8

rounded-xl

bg-amber-500

px-7
py-3

sm:px-8
sm:py-4

font-semibold

text-white

transition

hover:bg-amber-600
"

>

Contact Us

</Link>



</div>


</div>


</section>


)

}