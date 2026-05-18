import { Router, type IRouter } from "express";
import healthRouter from "./health";
import vendorsRouter from "./vendors";
import blogRouter from "./blog";

const router: IRouter = Router();

router.use(healthRouter);
router.use(vendorsRouter);
router.use(blogRouter);

export default router;
