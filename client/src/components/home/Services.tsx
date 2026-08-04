import {
  BriefcaseBusiness,
  Landmark,
  Receipt,
  Building2,
  FileCheck,
  Calculator
} from "lucide-react";

import Container from "../ui/Container";
import SectionTitle from "../ui/SectionTitle";


const Services = () => {


  const services = [

    {
      title: "Accounting",
      icon: <Calculator size={34} />
    },

    {
      title: "GST Services",
      icon: <Receipt size={34} />
    },

    {
      title: "Income Tax",
      icon: <Landmark size={34} />
    },

    {
      title: "Business Registration",
      icon: <Building2 size={34} />
    },

    {
      title: "Compliance",
      icon: <FileCheck size={34} />
    },

    {
      title: "Business Advisory",
      icon: <BriefcaseBusiness size={34} />
    }

  ];



  return (

    <section className="py-28 bg-slate-50">


      <Container>


        <SectionTitle

          badge="Services"

          title="Tailored Business Services"

          subtitle="Comprehensive financial and legal services for startups, SMEs and enterprises."

        />



        <div className="
          grid 
          md:grid-cols-2 
          lg:grid-cols-3 
          gap-8 
          mt-16
        ">


          {
            services.map((item)=>(


              <div

                key={item.title}

                className="
                group
                cursor-pointer
                bg-white
                rounded-3xl
                p-8
                border
                border-slate-100
                transition-all
                duration-300
                hover:-translate-y-3
                hover:shadow-2xl
                "

              >



                {/* Icon */}

                <div

                  className="
                  w-16
                  h-16
                  rounded-2xl
                  bg-blue-100
                  flex
                  items-center
                  justify-center
                  text-blue-700
                  transition-all
                  duration-300
                  group-hover:bg-blue-700
                  group-hover:text-white
                  group-hover:scale-110
                  "

                >

                  {item.icon}


                </div>




                {/* Title */}

                <h3

                  className="
                  mt-8
                  text-2xl
                  font-semibold
                  text-slate-900
                  transition
                  duration-300
                  group-hover:text-blue-700
                  "

                >

                  {item.title}


                </h3>




                {/* Description */}

                <p

                  className="
                  mt-4
                  text-slate-600
                  leading-8
                  "

                >

                  Professional end-to-end support tailored for your business needs.


                </p>




              </div>


            ))
          }


        </div>


      </Container>


    </section>

  );

};


export default Services;