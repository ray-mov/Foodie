import { Stack } from "expo-router";
import { Provider } from "react-redux";
import store from "./redux/store";

export default function RootLayout() {
  return (
    <Provider store={store}>
    <Stack screenOptions={{
      headerShown: false
    }}>
      <Stack.Screen name="HomeScreen" />
      <Stack.Screen name="MyRecipeScreen" />
      <Stack.Screen name="MyFavoriteScreen" />
      <Stack.Screen name="RecipeDetailScreen" />
      <Stack.Screen name="CustomRecipeScreen" />
    </Stack>
    </Provider>
  )
}
