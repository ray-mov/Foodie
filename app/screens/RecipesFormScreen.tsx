import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Crypto from 'expo-crypto';
import { useLocalSearchParams, useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { Image, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { heightPercentageToDP as hp, widthPercentageToDP as wp, } from "react-native-responsive-screen";
import { ASYNC_STORAGE_KEY } from '../utils/Constants';


const RecipesFormScreen = () => {
 
    const [title, setTitle] = useState("");
    const [image, setImage] = useState("");
    const [description, setDescription] = useState("");
    const router = useRouter();
    const { id } = useLocalSearchParams();


    const saverecipe = async () => {
       if (!title || !image || !description) return

       try {
        const stored = await AsyncStorage.getItem(ASYNC_STORAGE_KEY)
        const recipes = stored ? JSON.parse(stored) : []

        if (id) {
           const updatedRecipes = recipes.map( (r:any) =>{
            r.id === id ? { ...r, title, image, description}: r
           }) 

           await AsyncStorage.setItem(
          ASYNC_STORAGE_KEY,
          JSON.stringify(updatedRecipes)
        );

        }else{
            const newRecipe = {
                id: Crypto.randomUUID(),
                title,
                image,
                description,
            };
             await AsyncStorage.setItem(
          ASYNC_STORAGE_KEY,
          JSON.stringify([...recipes, newRecipe])
        );
        }
          router.back();

       } catch (error) {
         console.error("Save failed", error);
       }
    };

    useEffect(() => {

        if (!id) return

        const loadRecipe = async () => {
            try {
                const stored = await AsyncStorage.getItem(ASYNC_STORAGE_KEY);
                if (!stored) return;

                const recipes = JSON.parse(stored);
                const recipeToEdit = recipes.find((r: any) => r.id === id);

                if (recipeToEdit) {
                    setTitle(recipeToEdit.title);
                    setImage(recipeToEdit.image);
                    setDescription(recipeToEdit.description);
                }
            } catch (error) {
                console.error("Failed to load recipe", error);

            }
        }
        loadRecipe();
    }, [id])



    return (
        <View style={styles.container}>
            <TextInput
                placeholder="Title"
                value={title}
                onChangeText={setTitle}
                style={styles.input}
            />
            <TextInput
                placeholder="Image URL"
                value={image}
                onChangeText={setImage}
                style={styles.input}
            />
            {image ? (
                <Image source={{ uri: image }} style={styles.image} />
            ) : (
                <Text style={styles.imagePlaceholder}>Upload Image URL</Text>
            )}
            <TextInput
                placeholder="Description"
                value={description}
                onChangeText={setDescription}
                multiline={true}
                numberOfLines={4}
                style={[styles.input, { height: hp(20), textAlignVertical: "top" }]}
            />
            <TouchableOpacity onPress={saverecipe} style={styles.saveButton}>
                <Text style={styles.saveButtonText}>Save recipe</Text>
            </TouchableOpacity>
        </View>
    )
}

export default RecipesFormScreen

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: wp(4),
    },
    input: {
        marginTop: hp(4),
        borderWidth: 1,
        borderColor: "#ddd",
        padding: wp(.5),
        marginVertical: hp(1),
    },
    image: {
        width: 300,
        height: 200,
        margin: wp(2),
    },
    imagePlaceholder: {
        height: hp(20),
        justifyContent: "center",
        alignItems: "center",
        marginVertical: hp(1),
        borderWidth: 1,
        borderColor: "#ddd",
        textAlign: "center",
        padding: wp(2),
    },
    saveButton: {
        backgroundColor: "#4F75FF",
        padding: wp(2),
        alignItems: "center",
        borderRadius: 5,
        marginTop: hp(2),
    },
    saveButtonText: {
        color: "#fff",
        fontWeight: "bold",
    },
});