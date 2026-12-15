import { Pressable, StyleSheet, Text, View } from "react-native";

const Item = ({ topic, author, onAuthorPress }) => (
  <View style={styles.item}>
    <Text style={styles.topic} numberOfLines={2}>
      {topic}
    </Text>
    {onAuthorPress ? (
      <Pressable
        onPress={onAuthorPress}
        style={{ alignSelf: "flex-end", paddingVertical: 4, paddingLeft: 8 }}
      >
        <Text style={styles.author}>—{author}</Text>
      </Pressable>
    ) : (
      <Text style={styles.author}>—{author}</Text>
    )}
  </View>
);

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
});

export default Item;
