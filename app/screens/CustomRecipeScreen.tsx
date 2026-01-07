import AsyncStorage from "@react-native-async-storage/async-storage";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useEffect, useState } from "react";
import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from "react-native-responsive-screen";
import { ASYNC_STORAGE_KEY } from "../utils/Constants";
import { Recipe } from "../utils/interfaces";


const CustomRecipeScreen = () => {

  const router = useRouter();
  
  const [recipe, setRecipe] = useState<Recipe | null>(null)
  const [isFavourite, setIsFavourite] = useState<boolean>(false)

  const { id } = useLocalSearchParams();

  const handleToggleFavorite = async() => {
    if (!recipe) return
    try {
       const stored = await AsyncStorage.getItem(ASYNC_STORAGE_KEY);
    if (!stored) return;

    const recipes: Recipe[] = JSON.parse(stored);

    const updated = recipes.map((r) =>
      r.id === recipe.id
        ? { ...r, isFavourite: !isFavourite }
        : r
    );

    await AsyncStorage.setItem(
      ASYNC_STORAGE_KEY,
      JSON.stringify(updated)
    );

    setIsFavourite((prev) => !prev);
    setRecipe((prev) =>
      prev ? { ...prev, isFavourite: !isFavourite } : prev
    );
      
    } catch (error) {
       console.error("Failed to update favourite", error)
    }
  }

  useEffect(() => {

    if (!id) return

        const loadRecipe = async () => {
            try {
                const stored = await AsyncStorage.getItem(ASYNC_STORAGE_KEY);
                if (!stored) return;

                const recipes: Recipe[] = JSON.parse(stored);
                const recipe = recipes.find((r) => r.id == id);

                if (recipe) {
                    setRecipe(recipe)
                       setIsFavourite(!!recipe.isFavourite);
                }
            } catch (error) {
                console.error("Failed to load recipe", error);

            }
        }
        loadRecipe();

  }, [id])


  return (
    <ScrollView
      style={styles.container}
      showsVerticalScrollIndicator={false}
      contentContainerStyle={styles.scrollContent} testID="scrollContent"
    >
      {/* Recipe Image */}
      <View style={styles.imageContainer} testID="imageContainer">
        {recipe?.image && (
          <Image source={{ uri: recipe.image }} style={styles.recipeImage} />
        )}
      </View>
      <View
        style={styles.topButtonsContainer} testID="topButtonsContainer"
      >
        <TouchableOpacity
          onPress={() => router.back()}
          style={styles.backButton}
        >
          <Text>Back</Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={handleToggleFavorite}
          style={styles.favoriteButton}
        >
          <Text>{isFavourite ? "♥" : "♡"}</Text>
        </TouchableOpacity>
      </View>

      {/* Recipe Details */}
      <View style={styles.contentContainer} testID="contentContainer">
        <Text style={styles.recipeTitle}>{recipe?.title}</Text>
        <View style={styles.sectionContainer}>
          <Text style={styles.sectionTitle}>Content</Text>
          <Text style={styles.contentText}>{recipe?.description}</Text>
        </View>
      </View>
    </ScrollView>
  )
}

export default CustomRecipeScreen


const styles = StyleSheet.create({
  container: {
    backgroundColor: "white",
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 30,
  },
  imageContainer: {
    flexDirection: "row",
    justifyContent: "center",
  },
  recipeImage: {
    width: wp(98),
    height: hp(50),
    borderRadius: 35,
    borderBottomLeftRadius: 40,
    borderBottomRightRadius: 40,
    marginTop: 4,
  },
  contentContainer: {
    paddingHorizontal: wp(4),
    paddingTop: hp(4),
  },
  recipeTitle: {
    fontSize: hp(3),
    fontWeight: "bold",
    color: "#4B5563",
    marginBottom: hp(2),
  },
  sectionContainer: {
    marginBottom: hp(2),
  },
  sectionTitle: {
    fontSize: hp(2.5),
    fontWeight: "bold",
    color: "#4B5563",
    marginBottom: hp(1),
  },
  topButtonsContainer: {
    width: "100%",
    position: "absolute",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingTop: hp(4),
  },
  backButton: {
    padding: 8,
    borderRadius: 50,
    marginLeft: wp(5),
    backgroundColor: "white",
  },
  favoriteButton: {
    padding: 8,
    borderRadius: 50,
    marginRight: wp(5),
    backgroundColor: "white",
  },
  contentText: {
    fontSize: hp(1.6),
    color: "#4B5563",
  },
});
