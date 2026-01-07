 type Ingredient = {
  ingredientName: string;
  measure: string;
}

export type Recipe = {
  category: string;
  idFood: string;
  idCategory: string;

  recipeId: string;
  recipeName: string;
  recipeImage: string;
  recipeInstructions: string;

  recipeCategory: string;
  recipeOrigin: string;
  cookingDescription: string;
  recipeTags: string | null;
  alternateDrink: string | null;

  ingredients: Ingredient[];
};
