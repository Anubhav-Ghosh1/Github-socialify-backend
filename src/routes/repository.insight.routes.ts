import express from "express";
import {
  getInsights,
  createOrUpdateRepositoryInsight,
  deleteRepository,
} from "../controller/repository..controller";
import { verifyJWT } from "../middlewares/auth.middleware.js";

const router = express.Router();

router.get("/insights/", verifyJWT, getInsights);
router.put("/update/:repoURL", verifyJWT, createOrUpdateRepositoryInsight);
router.delete("/:repoURL", verifyJWT, deleteRepository);

export default router;
