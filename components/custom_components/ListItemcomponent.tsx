import { useRouter } from "expo-router";
import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { useFavorites } from "../../app/context/FavoritesContext";
import { Contact } from "../../types/types";

type Props = { contacts: Contact };

const ListitemComponent: React.FC<Props> = ({ contacts }) => {
  const router = useRouter();
  const favoritesContext = useFavorites();

  const isFav = favoritesContext?.favorites?.includes(contacts.id) ?? false;

  return (
    <Pressable
      onPress={() =>
        router.push(
          `/details/${contacts.id}?contact=${encodeURIComponent(
            JSON.stringify(contacts)
          )}`
        )
      }
      style={styles.row}
    >
      <View>
        <Text style={styles.name}>{contacts.name}</Text>
        <Text style={styles.phone}>{contacts.phone}</Text>
      </View>
      <Text style={styles.fav}>{isFav ? "★" : ""}</Text>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 12,
    paddingHorizontal: 14,
    backgroundColor: "white",
    borderRadius: 8,
    marginVertical: 4,
  },
  name: { fontSize: 16, fontWeight: "600" },
  phone: { fontSize: 14, color: "#555", marginTop: 4 },
  fav: { fontSize: 20, color: "gold" },
});

export default ListitemComponent;
