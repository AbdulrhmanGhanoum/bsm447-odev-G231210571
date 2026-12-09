import { Ionicons } from "@expo/vector-icons";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { useFonts } from "expo-font";
import { FlatList, Pressable, StyleSheet, Text, View } from "react-native";
import UseLinkApi from "./Components/useLinkAPi.js";

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

const Item = ({ topic, author }) => (
  <View style={styles.item}>
    <Text style={styles.topic} numberOfLines={2}>
      {topic}
    </Text>
    <Text style={styles.author}>—{author}</Text>
  </View>
);

function ListScreen({ navigation }) {
  let [loaded, error] = useFonts({
    "Jakarta-Light": require("./assets/Fonts/PlusJakartaSans-Light.ttf"),
    "Jakarta-Regular": require("./assets/Fonts/PlusJakartaSans-Regular.ttf"),
    "Jakarta-Bold": require("./assets/Fonts/PlusJakartaSans-Bold.ttf"),
  });

  if (!loaded && !error) {
    return null;
  }

  const [link] = UseLinkApi("https://dummyjson.com/quotes?limit=30&skip=90");
  const Data = link?.quotes;

  return (
    <View>
      {/* <Button
        title="test"
        onPress={() =>
          navigation.navigate("Detailed", {
            //quote: "تجربة اول كوت",
            // author: "عبدالرحمن",
          })
        }
      ></Button> */}

      <FlatList
        data={Data}
        renderItem={({ item }) => (
          <Pressable
            onHoverIn={{ backgroundColor: "black" }}
            onFocus={{ backgroundColor: "black" }}
            onClickCapture={{
              backgroundColor: "blackS",
            }}
            onPress={() =>
              navigation.navigate("Detailed", {
                quote: item.quote,
                author: item.author,
              })
            }
          >
            <Item topic={item.quote} author={item.author}></Item>
          </Pressable>
        )}
      ></FlatList>
    </View>
  );
}

function SavedScreen() {
  return (
    <View>
      <Text>here is saved screen</Text>
    </View>
  );
}
function DetailedScreen({ route }) {
  return (
    <View>
      <Text>{route.params.quote}</Text>
      <Text>{route.params.author}</Text>
    </View>
  );
}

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
          headerTitleStyle: {
            fontSize: 35,
            flex: 1,
            marginRight: 265,
            fontFamily: "Jakarta-Bold",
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
          headerTitleStyle: {
            fontSize: 30,
            flex: 1,
            marginRight: 265,
            fontFamily: "Jakarta-Bold",
          },
          headerStyle: { backgroundColor: "#ff5e000" },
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

        <Stack.Screen name="Detailed" component={DetailedScreen}></Stack.Screen>
      </Stack.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  item: {
    backgroundColor: "#ffffff",
    marginBottom: 20,
    borderRadius: 10,
    width: 350,
    marginLeft: 18,
    flex: 1,
    padding: 15,
    gap: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.09,
    shadowRadius: 8,
    elevation: 3,
  },
  topic: {
    fontSize: 20,
    color: "#1F2433",
    fontFamily: "Jakarta-Bold",
  },
  author: {
    fontWeight: "500",
    color: "242E8D",
    fontSize: 20,
    alignSelf: "flex-end",
    marginTop: 20,
    fontFamily: "Jakarta-Light",
  },
});
