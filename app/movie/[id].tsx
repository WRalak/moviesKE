import { View, Text, Image, Button, StyleSheet } from "react-native";
import { useLocalSearchParams } from "expo-router";
import { movies } from "../../data/movies";
import { useBookmarks } from "../../app/context/BookmarkContext";

export default function MoviePage() {
  const { id } = useLocalSearchParams();
  const movie = movies.find((m) => m.id === id);
  const { addBookmark, removeBookmark, isBookmarked } = useBookmarks();

  if (!movie) return <Text>Movie not found</Text>;

  return (
    <View style={styles.container}>
      <Image source={{ uri: movie.poster }} style={styles.poster} />
      <Text style={styles.title}>{movie.title}</Text>
      <Text style={styles.year}>{movie.year}</Text>

      {isBookmarked(movie.id) ? (
        <Button title="Remove Bookmark" onPress={() => removeBookmark(movie.id)} />
      ) : (
        <Button title="Add to Bookmark" onPress={() => addBookmark(movie)} />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: "center", padding: 20 },
  poster: { width: 200, height: 300, borderRadius: 8 },
  title: { fontSize: 22, fontWeight: "bold", marginTop: 10 },
  year: { fontSize: 18, color: "gray" },
});
