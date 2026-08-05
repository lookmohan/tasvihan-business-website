import {
    Target,
    Eye,
    ShieldCheck,
} from "lucide-react";


import Container from "../ui/Container";
import SectionTitle from "../ui/SectionTitle";



const Foundation = () => {


    const cards = [

        {
            icon:<Target size={32}/>,
            title:"Mission",
            text:"Helping businesses simplify accounting, taxation and compliance."
        },


        {
            icon:<Eye size={32}/>,
            title:"Vision",
            text:"To become India's most trusted business consulting partner."
        },


        {
            icon:<ShieldCheck size={32}/>,
            title:"Values",
            text:"Integrity, transparency and long-term relationships."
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


                <SectionTitle

                    badge="Our Foundation"

                    title="Driven by Purpose"

                    subtitle="Every business deserves reliable financial guidance and expert compliance support."

                />





                <div

                    className="
                    mt-12

                    grid
                    grid-cols-1

                    sm:grid-cols-2

                    lg:grid-cols-3

                    gap-6

                    lg:gap-8

                    "

                >



                    {
                        cards.map((card)=>(


                            <div

                                key={card.title}

                                className="
                                rounded-3xl
                                border
                                border-slate-100
                                bg-white
                                p-6

                                sm:p-8

                                shadow-sm
                                transition
                                duration-300

                                hover:-translate-y-2
                                hover:shadow-xl

                                "

                            >



                                <div

                                    className="
                                    flex
                                    h-14
                                    w-14

                                    sm:h-16
                                    sm:w-16

                                    items-center
                                    justify-center

                                    rounded-2xl
                                    bg-blue-100
                                    text-blue-700

                                    "

                                >

                                    {card.icon}


                                </div>




                                <h3

                                    className="
                                    mt-6

                                    text-xl
                                    font-semibold
                                    text-slate-900

                                    sm:text-2xl

                                    "

                                >

                                    {card.title}

                                </h3>




                                <p

                                    className="
                                    mt-4
                                    text-sm
                                    leading-7
                                    text-slate-600

                                    sm:text-base
                                    sm:leading-8

                                    "

                                >

                                    {card.text}

                                </p>



                            </div>


                        ))
                    }



                </div>



            </Container>


        </section>


    );


};


export default Foundation;