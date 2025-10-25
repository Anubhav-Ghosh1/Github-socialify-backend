import express from "express";
import { getRepoCard } from "../controller/card.controller.js";

const router = express.Router();

router.get("/card/:owner/:repo/:style/:selectedFields", getRepoCard);

export default router;