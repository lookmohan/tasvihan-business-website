import {
  Mail,
  Phone,
  MapPin,
  Clock,
  Send
} from "lucide-react";

import {
  motion
} from "framer-motion";

import {
  useState
} from "react";


const Contact = () => {


const [form,setForm] = useState({

name:"",
email:"",
phone:"",
service:"",
message:""

});



const handleChange = (
e:React.ChangeEvent<
HTMLInputElement |
HTMLTextAreaElement |
HTMLSelectElement
>
)=>{

setForm({

...form,

[e.target.name]: e.target.value

});

};



const handleSubmit = (
e:React.FormEvent
)=>{

e.preventDefault();


console.log(form);


alert(
"Thank you for contacting Tasvihan. We will get back to you soon."
);



setForm({

name:"",
email:"",
phone:"",
service:"",
message:""

});


};




const contactDetails=[

{
icon:<Phone className="text-blue-700"/>,
title:"Phone",
value:"+91 98765 43210",
link:"tel:+919876543210"
},


{
icon:<Mail className="text-blue-700"/>,
title:"Email",
value:"support@tasvihan.com",
link:"mailto:support@tasvihan.com"
}

];




return (


<section className="py-28 bg-slate-50">


<div className="container-custom">



<div className="grid lg:grid-cols-2 gap-16">



{/* LEFT CONTENT */}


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

>



<span className="
inline-block
rounded-full
bg-blue-100
px-5
py-2
text-sm
font-semibold
text-blue-700
">

Contact Us

</span>



<h2 className="
mt-6
text-4xl
lg:text-5xl
font-bold
text-slate-900
">

Let's Grow Your Business Together

</h2>



<p className="
mt-6
text-lg
leading-8
text-slate-600
">

Connect with Tasvihan Business Solutions for
accounting, taxation, GST registration and
business compliance support.

</p>




<div className="mt-10 space-y-6">



{
contactDetails.map((item)=>(


item.link ?


<a

key={item.title}

href={item.link}

target={
item.title==="Location"
?
"_blank"
:
undefined
}

className="
group
flex
items-start
gap-5
rounded-2xl
border
border-slate-100
bg-white
p-5
transition
duration-300
hover:-translate-y-1
hover:shadow-lg
"

>


<div className="
rounded-xl
bg-blue-100
p-4
group-hover:scale-110
transition
">

{item.icon}

</div>


<div>


<h3 className="
text-xl
font-semibold
text-slate-900
">

{item.title}

</h3>


<p className="
mt-2
text-slate-600
">

{item.value}

</p>


</div>



</a>



:

<div

key={item.title}

className="
flex
items-start
gap-5
rounded-2xl
border
border-slate-100
bg-white
p-5
"

>


<div className="
rounded-xl
bg-blue-100
p-4
">

{item.icon}

</div>


<div>


<h3 className="
text-xl
font-semibold
">

{item.title}

</h3>


<p className="
mt-2
text-slate-600
">

{item.value}

</p>


</div>


</div>



))

}



</div>



{/* GOOGLE MAP */}


<div className="
mt-10
overflow-hidden
rounded-3xl
shadow-lg
">


<iframe

src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d4455.918919261107!2d80.14857338291054!3d13.118680744761848!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a5263a72d63d28f%3A0x1955d69996a768ac!2sTavish%20Academy%20%E2%80%93%20NEET%2C%20JEE%2C%20IGCSE%2C%20CBSE%20%26%20NIOS%20Tuition%20%7C%20XI-XII%20PCM%2C%20English%20%26%20Hindi%20%7C%20Ambattur%2C%20Chennai!5e1!3m2!1sen!2sin!4v1785827448053!5m2!1sen!2sin"

width="600"

height="350"

style={{
border:0,
width:"100%"
}}

loading="lazy"

allowFullScreen

referrerPolicy="strict-origin-when-cross-origin"

/>


</div>



</motion.div>





{/* FORM */}



<motion.form

onSubmit={handleSubmit}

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

className="
rounded-3xl
border
border-slate-100
bg-white
p-10
shadow-xl
"


>



<h3 className="
text-3xl
font-bold
text-slate-900
">

Send Us a Message

</h3>


<p className="
mt-3
text-slate-600
">

Tell us about your business requirements.

</p>



<div className="mt-8 space-y-6">


<input

name="name"

value={form.name}

onChange={handleChange}

placeholder="Full Name"

required

className="
w-full
rounded-xl
border
p-4
outline-none
focus:border-blue-600
"

/>



<input

name="email"

type="email"

value={form.email}

onChange={handleChange}

placeholder="Email Address"

required

className="
w-full
rounded-xl
border
p-4
outline-none
focus:border-blue-600
"

/>



<input

name="phone"

value={form.phone}

onChange={handleChange}

placeholder="Phone Number"

className="
w-full
rounded-xl
border
p-4
outline-none
focus:border-blue-600
"

/>



<select

name="service"

value={form.service}

onChange={handleChange}

className="
w-full
rounded-xl
border
p-4
outline-none
focus:border-blue-600
"

>


<option value="">
Select Service
</option>

<option>
Accounting
</option>

<option>
GST Services
</option>

<option>
Income Tax
</option>

<option>
Business Registration
</option>

<option>
Compliance
</option>


</select>




<textarea

name="message"

rows={5}

value={form.message}

onChange={handleChange}

placeholder="Your Message"

className="
w-full
rounded-xl
border
p-4
outline-none
focus:border-blue-600
"

/>



<button

className="
flex
w-full
items-center
justify-center
gap-3
rounded-xl
bg-blue-700
py-4
font-semibold
text-white
transition
hover:bg-blue-800
"

>


<Send size={20}/>

Send Message


</button>



</div>



</motion.form>



</div>


</div>


</section>


);


};


export default Contact;