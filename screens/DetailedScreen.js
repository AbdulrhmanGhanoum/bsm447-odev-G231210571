import { Ionicons } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useEffect, useState } from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import UseLinkApi from "../Components/useLinkAPi.js";
import { SAVED_KEY } from "../constants";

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

const styles = StyleSheet.create({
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
});

export default DetailedScreen;
