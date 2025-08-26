import ListitemComponent from "@/components/custom_components/ListItemcomponent";
import { fetchContacts } from "@/lib/fetchContacts";
import React, { useCallback, useEffect, useState } from "react";
import {
  Button,
  FlatList,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { Contact } from "../../types/types";
import { useFavorites } from "../context/FavoritesContext";

export default function ContactsScreen() {
  const [contacts, setContacts] = useState<Contact[]>([]);
  const [search, setSearch] = useState("");
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const { favorites } = useFavorites();

  const loadContacts = useCallback(async () => {
    setError(null);
    try {
      const data = await fetchContacts();
      setContacts(data);
    } catch (err) {
      console.error(err);
      setError("Failed to load contacts.");
    }
  }, []);

  useEffect(() => {
    loadContacts();
  }, [loadContacts]);

  const onRefresh = async () => {
    setRefreshing(true);
    await loadContacts();
    setRefreshing(false);
  };

  const filteredContacts = contacts
    .filter((c) => c.name.toLowerCase().includes(search.toLowerCase()))
    .sort((a, b) => {
      const aFav = favorites.includes(a.id);
      const bFav = favorites.includes(b.id);
      if (aFav && !bFav) return -1;
      if (!aFav && bFav) return 1;
      return a.name.localeCompare(b.name);
    });

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.input}
        placeholder="Search..."
        value={search}
        onChangeText={setSearch}
      />

      {error ? (
        <View style={{ marginTop: 20 }}>
          <Text style={styles.empty}>{error}</Text>
          <Button title="Retry" onPress={loadContacts} />
        </View>
      ) : (
        <FlatList
          data={filteredContacts}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => <ListitemComponent contacts={item} />}
          ItemSeparatorComponent={() => <View style={styles.separator} />}
          refreshing={refreshing}
          onRefresh={onRefresh}
          ListEmptyComponent={<Text style={styles.empty}>No results</Text>}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, paddingTop: 50 },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    padding: 8,
    marginBottom: 12,
  },
  separator: { height: 1, backgroundColor: "#eee", marginVertical: 4 },
  empty: { textAlign: "center", marginTop: 20, color: "#666" },
});
