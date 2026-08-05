import { Router } from "express";


import {
authenticate
} from "../../middleware/auth.middleware";


import {

dashboard,
messages,
changeMessageStatus,
enquiries,
changeEnquiryStatus

} from "./admin.controller";



const router = Router();



// Admin profile

router.get(
"/profile",
authenticate,
(req,res)=>{


res.json({

success:true,

message:"Admin profile",

admin:req.user

});


}

);



// Dashboard

router.get(
"/dashboard",
authenticate,
dashboard
);



// Contact messages

router.get(
"/messages",
authenticate,
messages
);



router.patch(
"/messages/:id",
authenticate,
changeMessageStatus
);



// Service enquiries

router.get(
"/enquiries",
authenticate,
enquiries
);



router.patch(
"/enquiries/:id",
authenticate,
changeEnquiryStatus
);



export default router;