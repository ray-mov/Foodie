import React, { useState } from 'react';
import { FlatList, Image, StyleSheet, Text, View } from 'react-native';
import {
    heightPercentageToDP as hp,
    widthPercentageToDP as wp,
} from "react-native-responsive-screen";
import { SafeAreaView } from 'react-native-safe-area-context';
import ArticleCard from '../components/ArticleCard';
import Categories from '../components/Categories';
import { AllFoodsData, CategoriesData } from '../data/data';
import { AllFood, Category } from '../utils/interfaces';

const HomeScreen = () => {
    const [activeCategory, setActiveCategory] = useState<string | null>("Chicken");
    const [categories, setCategories] = useState<Category[]>(CategoriesData);
    const [allFood, setAllFood] = useState<AllFood[]>(AllFoodsData)

    const handleChangeCategory = (category: string) => {
        setActiveCategory(category);
    };

    const filteredfoods = (allFood ?? []).filter(
        (food) => food.category === activeCategory
    );


    return (
        <SafeAreaView style={styles.container}>
            <FlatList
                key={activeCategory}
                data={filteredfoods}
                keyExtractor={(item) => item.recipeId}
                showsVerticalScrollIndicator={false}
                numColumns={2}
                ListHeaderComponent={
                    <>
                        <View style={styles.headerContainer} testID="headerContainer">
                            <Image
                                source={{ uri: 'https://cdn.pixabay.com/photo/2017/02/23/13/05/avatar-2092113_1280.png' }}
                                style={styles.avatar}
                            />
                            <Text style={styles.greetingText}>Hello, User!</Text>
                        </View>
                        <View style={styles.titleContainer}>
                            <Text style={styles.title}>Make your own food,</Text>
                            <Text style={styles.subtitle}>
                                stay at <Text style={styles.highlight}>home</Text>
                            </Text>
                        </View>
                        <View testID="categoryList" style={{ marginBottom: 15 }}>
                            <Categories categories={CategoriesData} activeCategory={activeCategory} handleChangeCategory={handleChangeCategory} />
                        </View>
                    </>
                }
                renderItem={({ item, index }) => <ArticleCard item={item} index={index} />}
                contentContainerStyle={{ paddingBottom: hp(5) }}
                columnWrapperStyle={styles.row}
                
            />
        </SafeAreaView>
    )
}

export default HomeScreen

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#FFFFFF", // white
        //  paddingBottom: 50,
        // paddingTop: hp(10),
    },
    scrollContainer: {
        paddingBottom: 50,
        paddingTop: hp(14), // pt-14 equivalent
    },
    headerContainer: {
        marginHorizontal: wp(4), // mx-4 equivalent
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: hp(2),
        // marginTop: hp(-8.5),
    },
    avatar: {
        height: hp(5),
        width: hp(5.5),
    },
    greetingText: {
        fontSize: hp(1.7),
        color: "#52525B", // neutral-600
        fontWeight: "600", // font-semibold
        backgroundColor: "#F3F4F6", // gray-100
        paddingHorizontal: wp(2), // px-2
        paddingVertical: hp(0.5), // py-1
        borderRadius: 9999, // full rounded
        textAlign: "center",
    },
    titleContainer: {
        marginHorizontal: wp(4), // mx-4
        marginBottom: hp(2), // mb-2
    },
    title: {
        fontSize: hp(3.8),
        fontWeight: "600", // font-semibold
        color: "#52525B", // neutral-600
    },
    subtitle: {
        fontSize: hp(3.8),
        fontWeight: "600", // font-semibold
        color: "#52525B", // neutral-600
    },
    highlight: {
        color: "#F59E0B", // amber-400
    },
    row: {
    justifyContent: "space-between", // Align columns evenly
  },
});