import AsyncStorage from "@react-native-async-storage/async-storage";
import { useFocusEffect } from "@react-navigation/native";
import { useCallback, useState } from "react";
import { FlatList, Pressable, StyleSheet, Text, View } from "react-native";
import Item from "../Components/Item";
import { SAVED_KEY } from "../constants";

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

const styles = StyleSheet.create({
  emptyText: {
    textAlign: "center",
    marginTop: 40,
    fontSize: 16,
    fontFamily: "Jakarta-Regular",
    color: "#8E92A4",
  },
});

export default SavedScreen;
