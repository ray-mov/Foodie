import AsyncStorage from '@react-native-async-storage/async-storage';
import { useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from 'react-native';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from "react-native-responsive-screen";
import { SafeAreaView } from 'react-native-safe-area-context';
import { ASYNC_STORAGE_KEY } from '../utils/Constants';
import { Recipe } from '../utils/interfaces';


const MyRecepiScreen = () => {
  const [recipes, setRecipes] = useState<Recipe[]>([]);
  const [loading, setLoading] = useState(false)

  const router = useRouter()

  useEffect(() => {
    const fetchrecipes = async () => {
      try {
        setLoading(true)
        const jsonValue = await AsyncStorage.getItem(ASYNC_STORAGE_KEY);
        console.log(jsonValue);

        setRecipes(jsonValue != null ? JSON.parse(jsonValue) : []);

      } catch (error) {
        console.error(error)
      } finally {
        setLoading(false)
      }
    };

    fetchrecipes();
  }, []);

  const handleAddrecipe = (id?: string) => {
    router.push({
      pathname: "/screens/RecipesFormScreen",
      params: id ? { id } : {}
    })
  };

  const handlerecipeClick = (id: string) => {
    router.push({
      pathname: "/screens/CustomRecipeScreen",
      params: { id },
    });

  };
  const deleterecipe = async (id: string) => {
    try {
      const updatedRecipes = recipes.filter(r => r.id !== id);
      setRecipes(updatedRecipes);
      await AsyncStorage.setItem(
        ASYNC_STORAGE_KEY,
        JSON.stringify(updatedRecipes)
      )
    } catch (error) {
      console.error("Delete failed", error);
    }
  };

  const editrecipe = (id: string) => {
    router.push({
      pathname: "/screens/RecipesFormScreen",
      params: { id },
    });
  };

  return (
    <SafeAreaView style={styles.container}>
      <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
        <Text style={styles.backButtonText}>{"Back"}</Text>
      </TouchableOpacity>
      <TouchableOpacity onPress={() => handleAddrecipe()} style={styles.addButton}>
        <Text style={styles.addButtonText}>Add New recipe</Text>
      </TouchableOpacity>
      {
        loading ? (
          <ActivityIndicator size="large" color="#f59e0b" />
        ) : (
          <ScrollView contentContainerStyle={styles.scrollContainer}>

            {recipes.length === 0 ? (
              <Text style={styles.norecipesText}>No recipes added yet.</Text>
            ) : (
              recipes.map((recipe: Recipe) => (
                <View key={recipe.id} style={styles.recipeCard} testID="recipeCard">
                  <TouchableOpacity testID="handlerecipeBtn" onPress={() => handlerecipeClick(recipe.id)}>
                    <Image source={{ uri: recipe.image }} style={styles.recipeImage} />
                    <Text style={styles.recipeTitle}>{recipe.title}</Text>
                    <Text style={styles.recipeDescription} testID="recipeDescp">
                      {recipe.description}
                    </Text>
                  </TouchableOpacity>

                  {/* Edit and Delete Buttons */}
                  <View style={styles.actionButtonsContainer} testID="editDeleteButtons">
                    <TouchableOpacity
                      style={styles.editButton}
                      onPress={() => editrecipe(recipe.id)}>
                      <Text style={styles.editButtonText}>Edit</Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.deleteButton}
                      onPress={() => deleterecipe(recipe.id)}>
                      <Text style={styles.deleteButtonText}>Delete</Text>
                    </TouchableOpacity>
                  </View>
                </View>
              ))
            )
            }
          </ScrollView>
        )
      }
    </SafeAreaView>
  )
}

export default MyRecepiScreen

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: wp(4),
    backgroundColor: "#F9FAFB",
  },
  backButton: {
    marginBottom: hp(1.5),
  },
  backButtonText: {
    fontSize: hp(2.2),
    color: "#4F75FF",
  },
  addButton: {
    backgroundColor: "#4F75FF",
    padding: wp(2),
    alignItems: "center",
    borderRadius: 5,
    width: 300,
    marginHorizontal: "auto"
  },
  addButtonText: {
    color: "#fff",
    fontWeight: "600",
    fontSize: hp(2.2),
  },
  scrollContainer: {
    paddingBottom: hp(2),
    height: 'auto',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    flexWrap: 'wrap'
  },
  norecipesText: {
    textAlign: "center",
    fontSize: hp(2),
    color: "#6B7280",
    marginTop: hp(5),
  },
  recipeCard: {
    width: 400, // Make recipe card width more compact
    height: 300, // Adjust the height of the card to fit content
    backgroundColor: "#fff",
    padding: wp(3),
    borderRadius: 8,
    marginBottom: hp(2),
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
    elevation: 3, // for Android shadow
  },
  recipeImage: {
    width: 300, // Set width for recipe image
    height: 150, // Adjust height of the image
    borderRadius: 8,
    marginBottom: hp(1),
  },
  recipeTitle: {
    fontSize: hp(2),
    fontWeight: "600",
    color: "#111827",
    marginBottom: hp(0.5),
  },
  recipeDescription: {
    fontSize: hp(1.8),
    color: "#6B7280",
    marginBottom: hp(1.5),
  },
  actionButtonsContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: hp(1),
  },
  editButton: {
    backgroundColor: "#34D399",
    padding: wp(.5),
    borderRadius: 5,
    width: 100, // Adjust width of buttons to be more compact
    alignItems: "center",
  },
  editButtonText: {
    color: "#fff",
    fontWeight: "600",
    fontSize: hp(1.8),
  },
  deleteButton: {
    backgroundColor: "#EF4444",
    padding: wp(.5),
    borderRadius: 5,
    width: 100, // Adjust width of buttons to be more compact
    alignItems: "center",
  },
  deleteButtonText: {
    color: "#fff",
    fontWeight: "600",
    fontSize: hp(1.8),
  },
});
