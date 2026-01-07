
import { useRouter } from 'expo-router';
import React from 'react';
import { FlatList, Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from "react-native-responsive-screen";
import { useSelector } from 'react-redux';
import { AllFood } from '../utils/interfaces';

const FavoriteScreen = () => {

  const router = useRouter()

   const favoriterecipes = useSelector(
    (state: any) => state.favorites.favoriterecipes
  );

   const renderItem = ({ item }: { item: AllFood }) => (
    <TouchableOpacity
      style={styles.cardContainer}
      onPress={() =>
        router.push({
          pathname: "/screens/RecipeDetailScreen",
          params: { id: item.recipeId },
        })
      }
    >
      <Image source={{ uri: item.recipeImage }} style={styles.recipeImage} />

      <View>
        <Text style={styles.recipeTitle} numberOfLines={2}>
          {item.recipeName}
        </Text>
        <Text style={{ color: "#6B7280" }}>{item.recipeOrigin}</Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <>
    <View testID="FavoriteRecipes">
        <Text
          style={{ fontSize: hp(3.8), marginTop: hp(4), marginLeft: 20 }}
          className="font-semibold text-neutral-600"
        >
          My Favorite Recipes
        </Text>
      </View>
      <TouchableOpacity 
        onPress={()=> router.back()}
        style={{
          backgroundColor: "#2563EB",
          padding: 10,
          borderRadius: 5,
          marginTop: 10,
          width: 100,
          alignItems: "center",
          marginLeft: 20,
        }}>
          <Text style={{ color: "#fff" }}>Go back</Text>

      </TouchableOpacity>
      <FlatList
          data={favoriterecipes}
          keyExtractor={(item) => item.recipeId}
          renderItem={renderItem}
          contentContainerStyle={styles.listContentContainer}
          showsVerticalScrollIndicator={false}
        />
    </>
   
  )
}

export default FavoriteScreen


const styles = StyleSheet.create({
  emptyContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  emptyText: {
    fontSize: hp(2.5),
    color: "#6B7280", // text-neutral-600
  },
  listContentContainer: {
    paddingHorizontal: wp(4),
    paddingVertical: hp(2),
  },
  cardContainer: {
    backgroundColor: "white",
    marginBottom: hp(2),
    padding: wp(4),
    borderRadius: 10,
    elevation: 3, // For Android shadow
    shadowColor: "#000", // For iOS shadow
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    flexDirection: "row",
    alignItems: "center",
  },
  recipeImage: {
    width: wp(20),
    height: wp(20),
    borderRadius: 10,
    marginRight: wp(4),
  },
  recipeTitle: {
    fontSize: hp(2),
    fontWeight: "bold",
    color: "#4B5563", // text-neutral-700
  },
});