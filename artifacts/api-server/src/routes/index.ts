import { Router, type IRouter } from "express";
import authRouter from "./auth";
import healthRouter from "./health";
import contactRouter from "./contact";

const router: IRouter = Router();

router.use(authRouter);
router.use(healthRouter);
router.use(contactRouter);

export default router;
