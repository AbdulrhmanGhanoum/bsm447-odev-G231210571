import AsyncStorage from "@react-native-async-storage/async-storage";
import { Ionicons } from "@expo/vector-icons";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { NavigationContainer, useFocusEffect } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { useFonts } from "expo-font";
import { useCallback, useEffect, useState } from "react";
import {
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import UseLinkApi from "./Components/useLinkAPi.js";

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();
const SAVED_KEY = "saved_quotes";

const Item = ({ topic, author }) => (
  <View style={styles.item}>
    <Text style={styles.topic} numberOfLines={2}>
      {topic}
    </Text>
    <Text style={styles.author}>—{author}</Text>
  </View>
);

function ListScreen({ navigation }) {
  const [link] = UseLinkApi("https://dummyjson.com/quotes?limit=30&skip=90");
  const Data = link?.quotes;

  const [search, setSearch] = useState("");
  const [sortOrder, setSortOrder] = useState(null);

  let filteredData = Data || [];

  if (search !== "") {
    filteredData = filteredData.filter(
      (item) =>
        item.quote.toLowerCase().includes(search.toLowerCase()) ||
        item.author.toLowerCase().includes(search.toLowerCase()),
    );
  }

  if (sortOrder === "asc") {
    filteredData = [...filteredData].sort((a, b) =>
      a.quote.localeCompare(b.quote),
    );
  } else if (sortOrder === "desc") {
    filteredData = [...filteredData].sort((a, b) =>
      b.quote.localeCompare(a.quote),
    );
  }

  return (
    <View style={{ flex: 1 }}>
      {/* <Button
        title="test"
        onPress={() =>
          navigation.navigate("Detailed", {
            //quote: "تجربة اول كوت",
            // author: "عبدالرحمن",
          })
        }
      ></Button> */}

      <View style={styles.controlsRow}>
        <View style={styles.searchBox}>
          <Ionicons name="search" size={18} color="#8E92A4" />
          <TextInput
            style={styles.searchInput}
            placeholder="Search..."
            placeholderTextColor="#8E92A4"
            value={search}
            onChangeText={(text) => setSearch(text)}
          />
        </View>

        <Pressable
          onPress={() => setSortOrder(sortOrder === "asc" ? "desc" : "asc")}
          style={[styles.sortButton, sortOrder && styles.sortButtonActive]}
        >
          <Text
            style={[styles.sortButtonText, sortOrder && { color: "#ffffff" }]}
          >
            {sortOrder === "desc" ? "Z → A" : "A → Z"}
          </Text>
        </Pressable>
      </View>

      <FlatList
        data={filteredData}
        keyExtractor={(item) => String(item.id)}
        renderItem={({ item }) => (
          <Pressable
            onPress={() =>
              navigation.navigate("Detailed", {
                id: item.id,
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

function SavedScreen({ navigation }) {
  const [savedData, setSavedData] = useState([]);

  useFocusEffect(
    useCallback(() => {
      async function loadSaved() {
        try {
          const json = await AsyncStorage.getItem(SAVED_KEY);
          setSavedData(json ? JSON.parse(json) : []);
        } catch (e) {
          console.log(e);
        }
      }

      loadSaved();
    }, []),
  );

  return (
    <View style={{ flex: 1 }}>
      <FlatList
        data={savedData}
        keyExtractor={(item) => String(item.id)}
        ListEmptyComponent={
          <Text style={styles.emptyText}>No saved quotes yet.</Text>
        }
        renderItem={({ item }) => (
          <Pressable
            onPress={() =>
              navigation.navigate("Detailed", {
                id: item.id,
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

function DetailedScreen({ route }) {
  const [isSaved, setIsSaved] = useState(false);
  const quoteId = route.params.id ?? route.params.quote;

  useEffect(() => {
    async function checkIfSaved() {
      try {
        const json = await AsyncStorage.getItem(SAVED_KEY);
        const savedList = json ? JSON.parse(json) : [];
        const found = savedList.some((item) => item.id === quoteId);
        setIsSaved(found);
      } catch (e) {
        console.log(e);
      }
    }

    checkIfSaved();
  }, [quoteId]);

  async function toggleSave() {
    try {
      const json = await AsyncStorage.getItem(SAVED_KEY);
      const savedList = json ? JSON.parse(json) : [];
      const found = savedList.some((item) => item.id === quoteId);

      let newList;
      if (found) {
        newList = savedList.filter((item) => item.id !== quoteId);
        setIsSaved(false);
      } else {
        newList = [
          {
            id: quoteId,
            quote: route.params.quote,
            author: route.params.author,
          },
          ...savedList,
        ];
        setIsSaved(true);
      }

      await AsyncStorage.setItem(SAVED_KEY, JSON.stringify(newList));
    } catch (e) {
      console.log(e);
    }
  }

  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Text style={styles.topicInsideDetailedScreen}>{route.params.quote}</Text>
      <Text style={styles.authorInsideDetailedScreen}>
        —{route.params.author}
      </Text>

      <Pressable
        onPress={toggleSave}
        style={({ pressed }) => [
          styles.saveButton,
          isSaved && styles.savedButton,
          pressed && { opacity: 0.7, transform: [{ scale: 0.96 }] },
        ]}
      >
        <Ionicons
          name={isSaved ? "bookmark" : "bookmark-outline"}
          size={20}
          color={isSaved ? "#ffffff" : "#242E8D"}
        />
        <Text style={[styles.saveButtonText, isSaved && { color: "#ffffff" }]}>
          {isSaved ? "Saved" : "Save"}
        </Text>
      </Pressable>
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
          headerTitleStyle: {
            fontSize: 30,
            flex: 1,
            marginRight: 265,
            fontFamily: "Jakarta-Light",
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
    fontFamily: "Jakarta-Regular",
  },
  author: {
    fontWeight: "500",
    color: "242E8D",
    fontSize: 20,
    alignSelf: "flex-end",
    marginTop: 20,
    fontFamily: "Jakarta-Light",
    color: "#242E8D",
  },
  topicInsideDetailedScreen: {
    fontSize: 25,
    color: "#1F2433",
    fontFamily: "Jakarta-Regular",
    justifyContent: "center",
    alignItems: "center",
    padding: 30,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 3,
  },
  authorInsideDetailedScreen: {
    fontWeight: "500",
    color: "242E8D",
    fontSize: 25,
    //alignSelf: "flex-end",
    marginTop: 20,
    fontFamily: "Jakarta-Light",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 3,
    color: "#242E8D",
  },
  saveButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginTop: 40,
    paddingVertical: 12,
    paddingHorizontal: 28,
    borderRadius: 25,
    borderWidth: 1.5,
    borderColor: "#242E8D",
    backgroundColor: "#ffffff",
  },
  savedButton: {
    backgroundColor: "#242E8D",
  },
  saveButtonText: {
    fontSize: 16,
    fontFamily: "Jakarta-Bold",
    color: "#242E8D",
  },
  controlsRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    marginHorizontal: 18,
    marginTop: 8,
    marginBottom: 16,
  },
  searchBox: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    backgroundColor: "#ffffff",
    borderRadius: 12,
    paddingHorizontal: 12,
    height: 44,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.07,
    shadowRadius: 6,
    elevation: 2,
  },
  searchInput: {
    flex: 1,
    fontSize: 15,
    fontFamily: "Jakarta-Regular",
    color: "#1F2433",
  },
  sortButton: {
    height: 44,
    paddingHorizontal: 14,
    borderRadius: 12,
    backgroundColor: "#ffffff",
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.07,
    shadowRadius: 6,
    elevation: 2,
  },
  sortButtonActive: {
    backgroundColor: "#242E8D",
  },
  sortButtonText: {
    fontSize: 14,
    fontFamily: "Jakarta-Bold",
    color: "#242E8D",
  },
  emptyText: {
    textAlign: "center",
    marginTop: 40,
    fontSize: 16,
    fontFamily: "Jakarta-Regular",
    color: "#8E92A4",
  },
});