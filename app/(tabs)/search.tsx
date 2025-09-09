import { FlatList, View } from "react-native";
import { movies } from "../../data/movies";
import MovieCard from "../components/MovieCard";

export default function SearchScreen() {
  return (
    <View>
      <FlatList
        data={movies}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <MovieCard movie={item} />}
      />
    </View>
  );
}
