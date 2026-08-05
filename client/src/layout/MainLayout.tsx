import { Outlet } from "react-router-dom";

import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";


const MainLayout = () => {

    return (

        <div
            className="
            min-h-screen
            w-full
            flex
            flex-col
            bg-white
            "
        >

            <Navbar />


            <main
                className="
                flex-1
                pt-20
                w-full
                "
            >

                <Outlet />

            </main>


            <Footer />


        </div>

    );

};


export default MainLayout;  