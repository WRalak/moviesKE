import { View, Text, Image, TouchableOpacity, StyleSheet } from "react-native";
import { Link } from "expo-router";

export default function MovieCard({ movie }) {
  return (
    <Link href={`/movie/${movie.id}`} asChild>
      <TouchableOpacity style={styles.card}>
        <Image source={{ uri: movie.poster }} style={styles.image} />
        <View style={styles.textContainer}>
          <Text style={styles.title}>{movie.title}</Text>
          <Text style={styles.year}>{movie.year}</Text>
        </View>
      </TouchableOpacity>
    </Link>
  );
}

const styles = StyleSheet.create({
  card: { margin: 10, borderRadius: 10, overflow: "hidden", backgroundColor: "#fff", elevation: 3 },
  image: { width: "100%", height: 200 },
  textContainer: { padding: 10 },
  title: { fontSize: 16, fontWeight: "bold" },
  year: { fontSize: 14, color: "gray" },
});
