import { Ionicons } from "@expo/vector-icons";
import { useEffect, useState } from "react";
import {
  FlatList,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import Item from "../Components/Item";
import UseLinkApi from "../Components/useLinkAPi.js";

function ListScreen({ navigation }) {
  const [link] = UseLinkApi("https://dummyjson.com/quotes?limit=30&skip=90");
  const Data = link?.quotes;

  const [search, setSearch] = useState("");
  const [sortOrder, setSortOrder] = useState(null);
  const [selectedAuthor, setSelectedAuthor] = useState(null);
  const [randomIndex, setRandomIndex] = useState(null);

  useEffect(() => {
    if (Data && Data.length > 0 && randomIndex === null) {
      setRandomIndex(Math.floor(Math.random() * Data.length));
    }
  }, [Data, randomIndex]);

  let allData = Data || [];
  let authors = [...new Set(allData.map((item) => item.author))];
  let quoteOfTheDay =
    allData.length > 0 && randomIndex !== null ? allData[randomIndex] : null;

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
            {sortOrder === "asc"
              ? "A → Z"
              : sortOrder === "desc"
                ? "Z → A"
                : "Sort"}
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
            <Item
              topic={item.quote}
              author={item.author}
              onAuthorPress={() =>
                setSelectedAuthor(
                  selectedAuthor === item.author ? null : item.author,
                )
              }
            ></Item>
          </Pressable>
        )}
      ></FlatList>
    </View>
  );
}

const styles = StyleSheet.create({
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
  emptyText: {
    textAlign: "center",
    marginTop: 40,
    fontSize: 16,
    fontFamily: "Jakarta-Regular",
    color: "#8E92A4",
  },
});

export default ListScreen;
