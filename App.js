import { Ionicons } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { NavigationContainer, useFocusEffect } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { useFonts } from "expo-font";
import { useCallback, useEffect, useState } from "react";
import {
  FlatList,
  Pressable,
  ScrollView,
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
  const [selectedAuthor, setSelectedAuthor] = useState(null);

  let allData = Data || [];
  let authors = [...new Set(allData.map((item) => item.author))];
  let quoteOfTheDay =
    allData.length > 0 ? allData[new Date().getDate() % allData.length] : null;

  let filteredData = allData;

  if (selectedAuthor !== null) {
    filteredData = filteredData.filter(
      (item) => item.author === selectedAuthor,
    );
  }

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

      {authors.length > 0 && (
        <View style={{ marginBottom: 12 }}>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.authorFilterRow}
          >
            <Pressable
              onPress={() => setSelectedAuthor(null)}
              style={[
                styles.authorChip,
                selectedAuthor === null && styles.authorChipActive,
              ]}
            >
              <Text
                style={[
                  styles.authorChipText,
                  selectedAuthor === null && { color: "#ffffff" },
                ]}
              >
                All
              </Text>
            </Pressable>

            {authors.map((author) => {
              const isActive = selectedAuthor === author;
              return (
                <Pressable
                  key={author}
                  onPress={() => setSelectedAuthor(isActive ? null : author)}
                  style={[
                    styles.authorChip,
                    isActive && styles.authorChipActive,
                  ]}
                >
                  <Text
                    style={[
                      styles.authorChipText,
                      isActive && { color: "#ffffff" },
                    ]}
                  >
                    {author}
                  </Text>
                  {isActive && (
                    <Ionicons name="close" size={14} color="#ffffff" />
                  )}
                </Pressable>
              );
            })}
          </ScrollView>
        </View>
      )}

      <FlatList
        data={filteredData}
        keyExtractor={(item) => String(item.id)}
        ListHeaderComponent={
          quoteOfTheDay && search === "" && selectedAuthor === null ? (
            <Pressable
              onPress={() =>
                navigation.navigate("Detailed", {
                  id: quoteOfTheDay.id,
                  quote: quoteOfTheDay.quote,
                  author: quoteOfTheDay.author,
                })
              }
              style={styles.qotdCard}
            >
              <Text style={styles.qotdLabel}>QUOTE OF THE DAY</Text>
              <Text style={styles.qotdText} numberOfLines={3}>
                “{quoteOfTheDay.quote}”
              </Text>
              <Text style={styles.qotdAuthor}>—{quoteOfTheDay.author}</Text>
            </Pressable>
          ) : null
        }
        ListEmptyComponent={
          allData.length > 0 ? (
            <Text style={styles.emptyText}>No matching quotes found.</Text>
          ) : null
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
        contentContainerStyle={{ paddingTop: 15 }}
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

function DetailedScreen({ route, navigation }) {
  const [link] = UseLinkApi("https://dummyjson.com/quotes?limit=30&skip=90");
  const [isSaved, setIsSaved] = useState(false);
  const quoteId = route.params.id ?? route.params.quote;

  const allQuotes = link?.quotes || [];
  const otherQuotes = allQuotes.filter(
    (item) =>
      item.author === route.params.author &&
      item.id !== quoteId &&
      item.quote !== route.params.quote,
  );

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
    <ScrollView contentContainerStyle={styles.detailedContainer}>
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

      {otherQuotes.length > 0 && (
        <View style={styles.moreSection}>
          <Text style={styles.moreTitle}>More by {route.params.author}</Text>
          {otherQuotes.map((item) => (
            <Pressable
              key={item.id}
              onPress={() =>
                navigation.navigate("Detailed", {
                  id: item.id,
                  quote: item.quote,
                  author: item.author,
                })
              }
              style={styles.otherQuoteCard}
            >
              <Text style={styles.otherQuoteText} numberOfLines={2}>
                {item.quote}
              </Text>
            </Pressable>
          ))}
        </View>
      )}
    </ScrollView>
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

const styles = StyleSheet.create({
  item: {
    backgroundColor: "#ffffff",
    marginBottom: 20,
    borderRadius: 10,
    marginHorizontal: 18,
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
    fontSize: 20,
    alignSelf: "flex-end",
    marginTop: 20,
    fontFamily: "Jakarta-Light",
    color: "#242E8D",
  },
  detailedContainer: {
    flexGrow: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingTop: 70,
    paddingBottom: 40,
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
    marginBottom: 12,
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
  authorFilterRow: {
    paddingHorizontal: 18,
    gap: 8,
  },
  authorChip: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    paddingVertical: 7,
    paddingHorizontal: 14,
    borderRadius: 20,
    backgroundColor: "#ffffff",
    borderWidth: 1,
    borderColor: "#E0E3EE",
  },
  authorChipActive: {
    backgroundColor: "#242E8D",
    borderColor: "#242E8D",
  },
  authorChipText: {
    fontSize: 13,
    fontFamily: "Jakarta-Regular",
    color: "#242E8D",
  },
  qotdCard: {
    backgroundColor: "#242E8D",
    marginHorizontal: 18,
    marginBottom: 20,
    borderRadius: 14,
    padding: 18,
    gap: 10,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 4,
  },
  qotdLabel: {
    fontSize: 11,
    letterSpacing: 1.2,
    fontFamily: "Jakarta-Bold",
    color: "#C5CCF2",
  },
  qotdText: {
    fontSize: 18,
    color: "#ffffff",
    fontFamily: "Jakarta-Regular",
  },
  qotdAuthor: {
    fontSize: 15,
    color: "#E3E7FF",
    alignSelf: "flex-end",
    fontFamily: "Jakarta-Light",
  },
  moreSection: {
    width: "100%",
    paddingHorizontal: 22,
    marginTop: 40,
    gap: 12,
  },
  moreTitle: {
    fontSize: 16,
    fontFamily: "Jakarta-Bold",
    color: "#242E8D",
  },
  otherQuoteCard: {
    backgroundColor: "#ffffff",
    borderRadius: 10,
    padding: 14,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.07,
    shadowRadius: 6,
    elevation: 2,
  },
  otherQuoteText: {
    fontSize: 15,
    color: "#1F2433",
    fontFamily: "Jakarta-Regular",
  },
  emptyText: {
    textAlign: "center",
    marginTop: 40,
    fontSize: 16,
    fontFamily: "Jakarta-Regular",
    color: "#8E92A4",
  },
});
