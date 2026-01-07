export interface Category {
  idCategory: string;
  strCategory: string;
  strCategoryThumb: string;
}

export interface Ingredient {
  ingredientName: string;
  measure: string;
}

export interface AllFood {
  idFood: string;
  recipeId: string;

  category: string;
  idCategory: string;

  recipeName: string;
  recipeInstructions: string;
  cookingDescription: string;

  recipeImage: string;
  alternateDrink?: string | null;

  recipeCategory?: string | null;
  recipeOrigin: string;
  recipeTags?: string | null;

  ingredients: Ingredient[];
}

export interface Recipe{
  id: string
  title: string
  description : string
  image : string
  isFavourite? : boolean
}
