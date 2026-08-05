import { Helmet } from "react-helmet-async";


interface SEOProps{

title:string;

description:string;

keywords?:string;

}



export default function SEO({
title,
description,
keywords
}:SEOProps){



return(

<Helmet>


<title>
{title}
</title>



<meta
name="description"
content={description}
/>



{
keywords &&

<meta
name="keywords"
content={keywords}
/>

}



<meta
property="og:title"
content={title}
/>



<meta
property="og:description"
content={description}
/>



<meta
name="viewport"
content="width=device-width, initial-scale=1.0"
/>



</Helmet>


)


}