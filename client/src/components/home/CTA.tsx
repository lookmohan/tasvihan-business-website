import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

import Container from "../ui/Container";


const CTA = () => {


    return (

        <section

            className="
            py-16

            sm:py-20

            lg:py-24

            "

        >

            <Container>


                <div

                    className="
                    rounded-3xl

                    bg-blue-900

                    px-6

                    py-12

                    text-center

                    sm:px-10

                    lg:px-16

                    lg:py-16

                    "

                >



                    <h2

                        className="
                        text-3xl

                        font-bold

                        text-white

                        sm:text-4xl

                        lg:text-5xl

                        "

                    >

                        Ready To Grow Your Business?


                    </h2>





                    <p

                        className="
                        mx-auto

                        mt-5

                        max-w-2xl

                        text-base

                        leading-7

                        text-blue-100

                        sm:text-lg

                        sm:leading-8

                        "

                    >

                        Get expert accounting, taxation and compliance support from trusted professionals.

                    </p>





                    <div

                        className="
                        mt-8

                        flex

                        flex-col

                        items-center

                        justify-center

                        gap-4

                        sm:flex-row

                        "

                    >



                        <Link

                            to="/contact"

                            className="
                            flex

                            items-center

                            justify-center

                            gap-2

                            rounded-xl

                            bg-amber-500

                            px-7

                            py-3.5

                            font-semibold

                            text-white

                            transition

                            hover:bg-amber-600

                            hover:-translate-y-1

                            sm:px-8

                            sm:py-4

                            "

                        >

                            Contact Us

                            <ArrowRight size={18}/>

                        </Link>





                        <Link

                            to="/services"

                            className="
                            rounded-xl

                            border

                            border-white/30

                            px-7

                            py-3.5

                            font-semibold

                            text-white

                            transition

                            hover:bg-white/10

                            sm:px-8

                            sm:py-4

                            "

                        >

                            View Services

                        </Link>



                    </div>




                </div>



            </Container>


        </section>


    );


};


export default CTA;