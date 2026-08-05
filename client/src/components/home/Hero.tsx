import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import Container from "../ui/Container";


const Hero = () => {

    return (

        <section
            className="
            hero-gradient
            pt-16
            pb-20
            sm:pt-20
            sm:pb-24
            lg:pt-28
            lg:pb-32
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


                    {/* LEFT CONTENT */}

                    <motion.div

                        initial={{
                            opacity:0,
                            x:-50
                        }}

                        animate={{
                            opacity:1,
                            x:0
                        }}

                        transition={{
                            duration:0.8
                        }}

                        className="
                        text-center
                        lg:text-left
                        "

                    >


                        <span
                            className="
                            inline-block
                            rounded-full
                            bg-blue-100
                            px-5
                            py-2
                            text-sm
                            font-semibold
                            text-blue-700
                            "
                        >

                            Trusted Business Consultants

                        </span>



                        <h1

                            className="
                            mt-6
                            text-3xl
                            font-bold
                            leading-tight
                            text-slate-900

                            sm:text-4xl

                            lg:text-6xl
                            "

                        >

                            Building Strong Businesses Through Smart Financial Solutions

                        </h1>



                        <p

                            className="
                            mt-6
                            text-base
                            leading-7
                            text-slate-600

                            sm:text-lg
                            sm:leading-8

                            "

                        >

                            Accounting, GST, Income Tax, Company Registration and Compliance Services for Startups and Growing Businesses.

                        </p>




                        <div

                            className="
                            mt-8
                            flex
                            flex-col
                            gap-4

                            sm:flex-row
                            sm:justify-center

                            lg:justify-start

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
                                bg-blue-700
                                px-7
                                py-3.5
                                font-semibold
                                text-white
                                transition
                                duration-300
                                hover:bg-blue-800
                                hover:-translate-y-1

                                sm:px-8
                                sm:py-4
                                "

                            >

                                Book Consultation

                                <ArrowRight size={18}/>

                            </Link>




                            <Link

                                to="/services"

                                className="
                                flex
                                items-center
                                justify-center
                                rounded-xl
                                border
                                border-slate-300
                                bg-white
                                px-7
                                py-3.5
                                font-semibold
                                text-slate-800
                                transition
                                duration-300
                                hover:bg-slate-100
                                hover:-translate-y-1

                                sm:px-8
                                sm:py-4
                                "

                            >

                                Explore Services

                            </Link>



                        </div>



                    </motion.div>







                    {/* RIGHT IMAGE */}


                    <motion.div


                        initial={{
                            opacity:0,
                            x:50
                        }}

                        animate={{
                            opacity:1,
                            x:0
                        }}

                        transition={{
                            duration:0.8
                        }}


                        className="
                        w-full
                        rounded-3xl
                        bg-white
                        p-4
                        shadow-xl

                        sm:p-6

                        lg:p-8

                        transition
                        duration-500
                        hover:-translate-y-3
                        "

                    >


                        <img

                            src="https://images.unsplash.com/photo-1554224155-6726b3ff858f"

                            alt="Business consulting"

                            className="
                            w-full
                            rounded-2xl
                            object-cover
                            "

                        />


                    </motion.div>



                </div>


            </Container>


        </section>

    );

};


export default Hero;