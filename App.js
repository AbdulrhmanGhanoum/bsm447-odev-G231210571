import { Ionicons } from "@expo/vector-icons";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { FlatList, StyleSheet, Text, View } from "react-native";
import UseLinkApi from "./Components/useLinkAPi.js";

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

const Item = ({ topic, author }) => (
  <View style={styles.item}>
    <Text style={styles.topic} numberOfLines={2}>
      {topic}
    </Text>
    <Text style={styles.author}>--{author}</Text>
  </View>
);

function ListScreen({ navigation }) {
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
          <Item topic={item.quote} author={item.author}></Item>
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
            fontSize: 30,
            flex: 1,
            marginRight: 265,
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
    backgroundColor: "#472f9c",
    marginBottom: 20,
    borderRadius: 10,
    width: 350,
    height: 150,
    marginLeft: 18,
    flex: 1,
    padding: 15,
  },
  topic: {
    fontSize: 25,
    color: "white",
  },
  author: {
    fontWeight: "bold",
    color: "white",
    fontStyle: "italic",
  },
});
