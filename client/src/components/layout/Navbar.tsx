import { useState } from "react";
import { Menu, X } from "lucide-react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

const Navbar = () => {

  const [open, setOpen] = useState(false);


  const links = [
{
 name:"About",
 link:"/about"
},
{
 name:"Services",
 link:"/services"
},
{
 name:"Industries",
 link:"/industries"
},
{
 name:"Process",
 link:"/process"
},
{
 name:"FAQ",
 link:"/faq"
},
{
 name:"Contact",
 link:"/contact"
}
];


  return (

          <motion.header

          initial={{
          y:-100
          }}

          animate={{
          y:0
          }}

          transition={{
          duration:.6
          }}

          className="fixed top-0 left-0 w-full z-50 bg-white/80 backdrop-blur-lg border-b border-slate-100"

          >

      <div className="container-custom flex items-center justify-between py-5">


        {/* Logo */}

        <Link
          to="/"
          className="text-2xl font-bold text-blue-700"
        >

          Tasvihan

          <span className="block text-xs text-slate-500 font-medium">
            Business Solutions
          </span>

        </Link>



        {/* Desktop Menu */}

        <nav className="hidden lg:flex items-center gap-8">


          {
            links.map((item)=>(

              <Link
                key={item.name}
                to={item.link}
                className="text-slate-700 font-medium hover:text-blue-700 transition"
              >

                {item.name}

              </Link>

            ))
          }



          <Link
            to="/contact"
            className="btn-primary"
          >

            Get Started

          </Link>


        </nav>




        {/* Mobile Button */}

        <button
          className="lg:hidden text-slate-800"
          onClick={()=>setOpen(!open)}
        >

          {
            open
            ?
            <X size={28}/>
            :
            <Menu size={28}/>
          }


        </button>


      </div>





      {/* Mobile Menu */}

      {
        open && (

          <div className="lg:hidden bg-white border-t border-slate-100">


            <div className="container-custom py-6 flex flex-col gap-5">


              {
                links.map((item)=>(

                  <Link
                    key={item.name}
                    to={item.link}
                    onClick={()=>setOpen(false)}
                    className="text-slate-700 font-medium"
                  >

                    {item.name}

                  </Link>

                ))
              }



              <Link
                to="/contact"
                onClick={()=>setOpen(false)}
                className="btn-primary text-center"
              >

                Get Started

              </Link>


            </div>


          </div>

        )
      }



    </motion.header>

  );

};


export default Navbar;