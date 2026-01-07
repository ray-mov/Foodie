import { createSlice } from "@reduxjs/toolkit";



const initialState = {
  favoriterecipes: [], // Updated to handle favorite articles
};

const favoritesSlice = createSlice({
  name: "favorites",
  initialState,
  reducers: {
   toggleFavorite(state, action){
    const recipe = action.payload
    
    const exist = state.favoriterecipes.find(
      item => item.recipeId == recipe.recipeId
    )

    if (exist) {
      state.favoriterecipes = state.favoriterecipes.filter(
        item => item.recipeId !== recipe.recipeId
      )
      
    }else{
      state.favoriterecipes.push(recipe)
    }
    
   }
  },
});

export const { toggleFavorite } = favoritesSlice.actions;
export default favoritesSlice.reducer;
