import express from "express";

import {getOrder, addOrder} from "../controllers/Order.controller";
import router from "./Product.routes";

const router = express.Router();
router.get("/" , getOrder);
router.post("/", addOrder);


export default router;