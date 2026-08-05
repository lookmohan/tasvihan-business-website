import {
Router
} from "express";


import {
create,
getAll,
getPublic,
getOne,
getOnePublic,
update,
remove
} from "./services.controller";


import {
authenticate
} from "../../middleware/auth.middleware";


const router = Router();



// Public website services list
router.get(
"/public",
getPublic
);


// Public single service
router.get(
"/public/:slug",
getOnePublic
);



// Admin routes

router.post(
"/",
authenticate,
create
);


router.get(
"/",
authenticate,
getAll
);


router.get(
"/:id",
authenticate,
getOne
);


router.patch(
"/:id",
authenticate,
update
);


router.delete(
"/:id",
authenticate,
remove
);



export default router;