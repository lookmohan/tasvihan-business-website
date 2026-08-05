import express from "express";
import cors from "cors";
import serviceRoutes from "./modules/services/services.routes";
import errorMiddleware from "./middleware/errorMiddleware";
import authRoutes from "./modules/auth/auth.routes";
import adminRoutes from "./modules/admin/admin.routes";
import contactRoutes from "./modules/contact/contact.routes";
import enquiryRoutes from "./modules/enquiry/enquiry.routes";

const app = express();


app.use(cors());

app.use(express.json());



app.get("/", (_, res)=>{

  res.json({
    success:true,
    message:"Tasvihan Business Backend API"
  });

});



app.use(
  "/api/auth",
  authRoutes
);

app.use(
"/api/admin",
adminRoutes
);

app.use(
"/api/contact",
contactRoutes
);

app.use(
"/api/enquiry",
enquiryRoutes
);

app.use(
"/api/services",
serviceRoutes
);

app.use(errorMiddleware);



export default app;