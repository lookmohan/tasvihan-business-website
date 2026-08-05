import {
    CheckCircle2,
    Users,
    Shield,
    Clock
} from "lucide-react";


import Container from "../ui/Container";
import SectionTitle from "../ui/SectionTitle";


const WhyChooseUs = () => {


    const points = [

        {
            icon:<CheckCircle2 size={30}/>,
            title:"Reliable Support",
            text:"Dedicated assistance for your accounting and compliance needs."
        },


        {
            icon:<Users size={30}/>,
            title:"Expert Guidance",
            text:"Professional solutions designed around your business goals."
        },


        {
            icon:<Shield size={30}/>,
            title:"Trusted Service",
            text:"Transparent processes with focus on accuracy and security."
        },


        {
            icon:<Clock size={30}/>,
            title:"Timely Delivery",
            text:"Complete tasks on time with proper communication."
        }

    ];



    return (

        <section

            className="
            bg-white

            py-16

            sm:py-20

            lg:py-24

            "

        >

            <Container>


                <div

                    className="
                    grid

                    grid-cols-1

                    lg:grid-cols-2

                    gap-12

                    lg:gap-16

                    items-center

                    "

                >



                    {/* LEFT */}


                    <div>


                        <SectionTitle

                            badge="Why Choose Us"

                            title="Your Trusted Business Partner"

                            subtitle="We provide accurate, reliable and professional business support services that help companies focus on growth."

                        />



                    </div>





                    {/* RIGHT */}


                    <div

                        className="
                        grid

                        grid-cols-1

                        sm:grid-cols-2

                        gap-5

                        "

                    >



                        {
                            points.map((item)=>(


                                <div

                                    key={item.title}

                                    className="
                                    rounded-3xl

                                    border

                                    border-slate-100

                                    bg-white

                                    p-6

                                    shadow-sm

                                    transition

                                    duration-300

                                    hover:-translate-y-2

                                    hover:shadow-lg

                                    "

                                >



                                    <div

                                        className="
                                        flex
                                        h-12
                                        w-12

                                        items-center
                                        justify-center

                                        rounded-xl

                                        bg-blue-100

                                        text-blue-700

                                        "

                                    >

                                        {item.icon}


                                    </div>




                                    <h3

                                        className="
                                        mt-5

                                        text-lg

                                        font-semibold

                                        text-slate-900

                                        "

                                    >

                                        {item.title}

                                    </h3>




                                    <p

                                        className="
                                        mt-3

                                        text-sm

                                        leading-6

                                        text-slate-600

                                        "

                                    >

                                        {item.text}

                                    </p>



                                </div>


                            ))
                        }



                    </div>



                </div>


            </Container>


        </section>


    );


};


export default WhyChooseUs;