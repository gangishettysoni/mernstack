import express from "express";
import {
  getAllRecipes,
  addRecipe,
  updateRecipe,
  deleteRecipe,
} from "../controllers/recipeController.js"

import { verifyToken } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/", getAllRecipes);
router.post("/", verifyToken, addRecipe);
router.put("/:id", verifyToken, updateRecipe);
router.delete("/:id", verifyToken, deleteRecipe);

export default router;
