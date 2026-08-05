interface SectionTitleProps {


badge?: string;

title: string;

subtitle?: string;

className?: string;


}



const SectionTitle = ({

badge,

title,

subtitle,

className = ""

}: SectionTitleProps) => {


return (

<div
className={`
max-w-3xl
${className}
`}
>


{
badge && (

<span
className="
inline-flex
rounded-full
bg-blue-100
px-4
py-2
text-xs
font-semibold
text-blue-700

sm:px-5
sm:text-sm
"
>

{badge}

</span>

)

}



<h2

className="
mt-5

text-3xl
font-bold
leading-tight
text-slate-900

sm:text-4xl

lg:text-5xl
"

>

{title}

</h2>





{
subtitle && (

<p

className="
mt-5

text-base
leading-7
text-slate-600

sm:text-lg
sm:leading-8
"

>

{subtitle}

</p>

)

}



</div>

);


};


export default SectionTitle;