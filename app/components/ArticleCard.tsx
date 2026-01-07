
import React from 'react';
import { Image, StyleSheet, Text, TouchableOpacity } from "react-native";

import { useRouter } from 'expo-router';
import { heightPercentageToDP as hp, widthPercentageToDP as wp, } from "react-native-responsive-screen";
import { AllFood } from '../utils/interfaces';

type ArticleCardProps ={
    item : AllFood
    index: number
}
const ArticleCard: React.FC<ArticleCardProps> = ({item, index}) => {

 const router = useRouter() 
  
  return (
    <TouchableOpacity  style={[styles.cardContainer, { paddingLeft: 20, paddingRight: 15}]} testID="articleDisplay"
    onPress={ () => router.push({
      pathname:"/screens/RecipeDetailScreen",
      params: { id: item.recipeId }
    })}
    >
       <Image
        source={{ uri: item.recipeImage }}
        style={styles.articleImage}
        resizeMode="cover"
      />

      <Text style={styles.articleText} numberOfLines={2}>
        {item.recipeName}
      </Text>

      <Text style={styles.articleDescription} numberOfLines={1}>
        {item.recipeOrigin}
      </Text>
    </TouchableOpacity>
  )
}

export default ArticleCard

const styles = StyleSheet.create({
   cardContainer: {
    justifyContent: "center",
    marginBottom: hp(1.5),
    flex: 1, // Allows cards to grow and fill space evenly
  },
    articleImage: {
    width: "100%",
     height: hp(18),
    borderRadius: 35,
    backgroundColor: "rgba(0, 0, 0, 0.05)", // bg-black/5
  },
  articleText: {
    fontSize: hp(1.5),
    fontWeight: "600", // font-semibold
    color: "#52525B", // text-neutral-600
    marginLeft: wp(2),
    marginTop: hp(0.5),
  },
  articleDescription: {
    fontSize: hp(1.2),
    color: "#6B7280", // gray-500
    marginLeft: wp(2),
    marginTop: hp(0.5),
  },
}
)