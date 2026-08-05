import {
  useState
} from "react";


export default function ConsultationForm(){

const [submitted,setSubmitted] = useState(false);


const handleSubmit = (
e:React.FormEvent<HTMLFormElement>
)=>{

e.preventDefault();

setSubmitted(true);

};



if(submitted){

return(

<div
className="
rounded-2xl
bg-green-50
p-8
text-center
"
>

<h3
className="
text-2xl
font-bold
text-green-700
"
>
Thank You!
</h3>


<p
className="
mt-3
text-slate-600
"
>
Our team will contact you soon.
</p>


</div>

);

}



return(

<form

onSubmit={handleSubmit}

className="
space-y-5
"

>



<input

type="text"

placeholder="Full Name"

required

className="
w-full
rounded-xl
border
border-slate-200
p-4
outline-none
focus:ring-2
focus:ring-blue-500
"

/>





<input

type="email"

placeholder="Email Address"

required

className="
w-full
rounded-xl
border
border-slate-200
p-4
outline-none
focus:ring-2
focus:ring-blue-500
"

/>





<input

type="tel"

placeholder="Phone Number"

required

className="
w-full
rounded-xl
border
border-slate-200
p-4
outline-none
focus:ring-2
focus:ring-blue-500
"

/>





<select

required

className="
w-full
rounded-xl
border
border-slate-200
p-4
outline-none
focus:ring-2
focus:ring-blue-500
"

>


<option value="">
Select Service
</option>


<option>
Accounting Services
</option>


<option>
GST Services
</option>


<option>
Income Tax Services
</option>


<option>
Company Registration
</option>


<option>
Compliance Services
</option>


<option>
Business Advisory
</option>


</select>





<textarea

placeholder="Tell us about your requirement"

rows={4}

className="
w-full
rounded-xl
border
border-slate-200
p-4
outline-none
focus:ring-2
focus:ring-blue-500
"

/>





<button

type="submit"

className="
w-full
rounded-xl
bg-blue-900
py-3
font-semibold
text-white
hover:bg-blue-950
transition
"

>

Get Consultation

</button>



</form>

);

}