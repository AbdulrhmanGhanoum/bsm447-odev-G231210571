import { Ionicons } from "@expo/vector-icons";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { useFonts } from "expo-font";
import DetailedScreen from "./screens/DetailedScreen";
import ListScreen from "./screens/ListScreen";
import SavedScreen from "./screens/SavedScreen";

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

function MainTab() {
  return (
    <Tab.Navigator
      screenOptions={{
        tabBarInactiveTintColor: "#242e8d",
        tabBarActiveTintColor: "#242e8d",
      }}
    >
      <Tab.Screen
        name="List"
        component={ListScreen}
        options={{
          //headerTitleAlign: "left",
          headerTitleStyle: {
            fontSize: 30, // أو 35 في List
            fontFamily: "Jakarta-Light",
          },
          headerStyle: {
            backgroundColor: "#ff5e0000",
          },
          headerTintColor: "#242e8d",
          tabBarIcon: ({ focused, color, size }) => (
            <Ionicons
              name={focused ? "list-circle-sharp" : "list-outline"}
              size={size}
              color={color}
            />
          ),
        }}
      ></Tab.Screen>

      <Tab.Screen
        name="Saved"
        component={SavedScreen}
        options={{
          //headerTitleAlign: "left",
          headerTitleStyle: {
            fontSize: 25,
            //flex: 1,
            //marginRight: 280,
            fontFamily: "Jakarta-Light",
          },
          headerStyle: { backgroundColor: "#ff5e0000" },
          headerTintColor: "#242e8d",
          tabBarIcon: ({ focused, color, size }) => (
            <Ionicons
              name={focused ? "bookmark-sharp" : "bookmark-outline"}
              color={color}
              size={size}
            ></Ionicons>
          ),
        }}
      />
    </Tab.Navigator>
  );
}

export default function App() {
  let [loaded, error] = useFonts({
    "Jakarta-Light": require("./assets/Fonts/PlusJakartaSans-Light.ttf"),
    "Jakarta-Regular": require("./assets/Fonts/PlusJakartaSans-Regular.ttf"),
    "Jakarta-Bold": require("./assets/Fonts/PlusJakartaSans-Bold.ttf"),
  });

  if (!loaded && !error) {
    return null;
  }

  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen
          name="MainTabs"
          component={MainTab}
          options={{
            headerShown: false,
          }}
        ></Stack.Screen>

        <Stack.Screen
          name="Detailed"
          component={DetailedScreen}
          options={{
            title: "Details",
            headerTintColor: "#242E8D",
            headerTitleStyle: { fontFamily: "Jakarta-Bold" },
            headerShown: false,
          }}
        ></Stack.Screen>
      </Stack.Navigator>
    </NavigationContainer>
  );
}
