import { transporter } from "../config/mail";



export const sendContactNotification = async(
data:any
)=>{


await transporter.sendMail({

from:
process.env.SMTP_USER,


to:
process.env.ADMIN_EMAIL,


subject:
"New Contact Message - Tasvihan Business Solutions",



html:`

<h2>New Contact Message</h2>

<p><b>Name:</b> ${data.fullName}</p>

<p><b>Email:</b> ${data.email}</p>

<p><b>Phone:</b> ${data.phone}</p>

<p><b>Service:</b> ${data.service}</p>

<p><b>Message:</b> ${data.message}</p>

`

});


};