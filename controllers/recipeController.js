
import Recipe from "../models/Recipe.js";

export const getAllRecipes = async (req, res) => {
  try {
    const recipes = await Recipe.find().populate("userId", "name email");
    res.json(recipes);
  } catch (error) {
    res.status(500).json({ message: "Error fetching recipes", error });
  }
};

export const addRecipe = async (req, res) => {
  try {
    const { title, description, ingredients, image } = req.body;
    const newRecipe = new Recipe({
      title,
      description,
      ingredients,
      
      userId: req.user.id,
    });
    await newRecipe.save();
    res.status(201).json({ message: "Recipe added successfully", recipe: newRecipe });
  } catch (error) {
    res.status(500).json({ message: "Error adding recipe", error });
  }
};

export const updateRecipe = async (req, res) => {
  try {
    const recipe = await Recipe.findById(req.params.id);
    if (!recipe) return res.status(404).json({ message: "Recipe not found" });
    if (recipe.userId.toString() !== req.user.id)
      return res.status(403).json({ message: "Not authorized" });

    Object.assign(recipe, req.body);
    await recipe.save();
    res.json({ message: "Recipe updated", recipe });
  } catch (error) {
    res.status(500).json({ message: "Error updating recipe", error });
  }
};

export const deleteRecipe = async (req, res) => {
  try {
    const recipe = await Recipe.findById(req.params.id);
    if (!recipe) return res.status(404).json({ message: "Recipe not found" });
    if (recipe.userId.toString() !== req.user.id)
      return res.status(403).json({ message: "Not authorized" });

    await recipe.deleteOne();
    res.json({ message: "Recipe deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Error deleting recipe", error });
  }
};
