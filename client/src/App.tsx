import {
  Routes,
  Route,
  useLocation
} from "react-router-dom";

import {
  AnimatePresence
} from "framer-motion";


// Layout
import MainLayout from "./layout/MainLayout";


// Common
import PageTransition from "./components/common/PageTransition";
import ScrollToTop from "./components/common/ScrollToTop";


// Pages
import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Services from "./pages/Services";
import Industries from "./pages/Industries";
import Process from "./pages/Process";
import FAQ from "./pages/FAQ";



// Service Pages
import Accounting from "./pages/services/Accounting";
import GST from "./pages/services/GST";
import IncomeTax from "./pages/services/IncomeTax";
import CompanyRegistration from "./pages/services/CompanyRegistration";
import Compliance from "./pages/services/Compliance";
import BusinessAdvisory from "./pages/services/BusinessAdvisory";



function App(){

const location = useLocation();


return(

<>

<ScrollToTop/>


<AnimatePresence mode="wait">


<Routes
location={location}
key={location.pathname}
>


<Route
element={
<MainLayout/>
}
>


<Route
path="/"
element={
<PageTransition>
<Home/>
</PageTransition>
}
/>



<Route
path="/about"
element={
<PageTransition>
<About/>
</PageTransition>
}
/>



<Route
path="/services"
element={
<PageTransition>
<Services/>
</PageTransition>
}
/>



<Route
path="/industries"
element={
<PageTransition>
<Industries/>
</PageTransition>
}
/>



<Route
path="/process"
element={
<PageTransition>
<Process/>
</PageTransition>
}
/>



<Route
path="/faq"
element={
<PageTransition>
<FAQ/>
</PageTransition>
}
/>



<Route
path="/contact"
element={
<PageTransition>
<Contact/>
</PageTransition>
}
/>





{/* SERVICE ROUTES */}


<Route
path="/services/accounting"
element={
<PageTransition>
<Accounting/>
</PageTransition>
}
/>



<Route
path="/services/gst"
element={
<PageTransition>
<GST/>
</PageTransition>
}
/>



<Route
path="/services/income-tax"
element={
<PageTransition>
<IncomeTax/>
</PageTransition>
}
/>



<Route
path="/services/company-registration"
element={
<PageTransition>
<CompanyRegistration/>
</PageTransition>
}
/>



<Route
path="/services/compliance"
element={
<PageTransition>
<Compliance/>
</PageTransition>
}
/>



<Route
path="/services/business-advisory"
element={
<PageTransition>
<BusinessAdvisory/>
</PageTransition>
}
/>



</Route>



</Routes>


</AnimatePresence>


</>

);

}


export default App;