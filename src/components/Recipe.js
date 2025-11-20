import React from "react";
import RecipeBanner from './RecipeBanner';
import Footer from './Footer';
import RecipeTypes from './RecipeTypes';
import TasteRecipe from './TasteRecipe';
function Recipe() {
  return (
    <div>
      <RecipeBanner/>
    <RecipeTypes/>
    <TasteRecipe/>
      <Footer/>
    </div>
  );
}

export default Recipe;