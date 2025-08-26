import { useLocalSearchParams, useRouter } from "expo-router";
import { Button, Pressable, StyleSheet, Text, View } from "react-native";
import { useFavorites } from "../context/FavoritesContext";

export default function DetailScreen() {
  const { contact, id } = useLocalSearchParams<{
    contact: string;
    id: string;
  }>();
  const router = useRouter();
  const { favorites, toggleFavorite } = useFavorites();

  const parsedContact = contact ? JSON.parse(contact) : null;
  const isFav = id && favorites.includes(id);

  if (!parsedContact) {
    return (
      <View style={styles.container}>
        <Text>No contact data</Text>
        <Button title="Back" onPress={() => router.back()} />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.name}>{parsedContact.name}</Text>
      <Text>📞 {parsedContact.phone}</Text>
      <Text>📧 {parsedContact.email}</Text>

      <Pressable
        style={[styles.favBtn, isFav && styles.favActive]}
        onPress={() => toggleFavorite(parsedContact.id)}
      >
        <Text style={{ color: "white" }}>
          {isFav ? "★ Favorited" : "☆ Mark Favorite"}
        </Text>
      </Pressable>

      <Button title="Back" onPress={() => router.back()} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center" },
  name: { fontSize: 24, fontWeight: "bold", marginBottom: 10 },
  favBtn: {
    marginTop: 20,
    marginBottom: 20,
    padding: 12,
    backgroundColor: "#333",
    borderRadius: 8,
  },
  favActive: { backgroundColor: "gold" },
});
