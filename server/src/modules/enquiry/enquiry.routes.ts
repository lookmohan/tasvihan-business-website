import { Router } from "express";


import {
sendEnquiry,
enquiries
} from "./enquiry.controller";



const router = Router();



// Public service enquiry form

router.post(
"/",
sendEnquiry
);



// Admin enquiry list (later we will protect this)

router.get(
"/",
enquiries
);



export default router;