
import React from "react";
import { FlatList, ListRenderItem, StyleSheet } from "react-native";
import { heightPercentageToDP as hp, widthPercentageToDP as wp, } from "react-native-responsive-screen";
import { AllFood, Category } from "../utils/interfaces";
import ArticleCard from "./ArticleCard";

type RecipeProps ={
    categories : Category[];
    foods : AllFood[];
}

const renderItem :ListRenderItem<AllFood> = ({ item, index }) => (
<ArticleCard item={item} index={index} />
  );

const Recipes : React.FC<RecipeProps>= ({categories, foods}) => {
   
    return (
        <FlatList 
        data={foods} 
        keyExtractor={(item) => item.idFood}
        numColumns={2}
        renderItem={renderItem} 
        columnWrapperStyle={styles.row}
        showsVerticalScrollIndicator={false}
        />
  )
}

export default Recipes

const styles = StyleSheet.create({
  container: {
    marginHorizontal: wp(4), // mx-4 equivalent
    marginTop: hp(2),
  },
  title: {
    fontSize: hp(3),
    fontWeight: "600", // font-semibold
    color: "#52525B", // text-neutral-600
    marginBottom: hp(1.5),
  },
  loading: {
    marginTop: hp(20),
  },


  row: {
    justifyContent: "space-between", // Align columns evenly
  },
});