import { View, Text, FlatList, Image, TouchableOpacity, StyleSheet } from "react-native";
import { useBookmarks } from "../../app/context/BookmarkContext";
import { Link } from "expo-router";

export default function BookmarkScreen() {
  const { bookmarks } = useBookmarks();

  if (bookmarks.length === 0) {
    return (
      <View style={styles.empty}>
        <Text>No bookmarks yet 📭</Text>
      </View>
    );
  }

  return (
    <FlatList
      data={bookmarks}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => (
        <Link href={`/movie/${item.id}`} asChild>
          <TouchableOpacity style={styles.movie}>
            <Image source={{ uri: item.poster }} style={styles.poster} />
            <Text style={styles.title}>{item.title}</Text>
          </TouchableOpacity>
        </Link>
      )}
    />
  );
}

const styles = StyleSheet.create({
  empty: { flex: 1, justifyContent: "center", alignItems: "center" },
  movie: { flexDirection: "row", padding: 10, alignItems: "center" },
  poster: { width: 60, height: 90, borderRadius: 4, marginRight: 10 },
  title: { fontSize: 16, fontWeight: "bold" },
});
