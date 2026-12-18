import { useLocalSearchParams } from "expo-router";
import { useState } from "react";
import { FlatList, Pressable, StyleSheet, Text, TextInput, View } from "react-native";
import CarteActivite from "../../components/CarteActivite";
import { activites, estComplete } from "../../data/activites";

const CATEGORIES = ["toutes", "sport", "culture", "atelier", "soiree"] as const;

export default function Activites() {
  const params = useLocalSearchParams();
  const [categorie, setCategorie] = useState<string>(
    typeof params.categorie === "string" ? params.categorie : "toutes"
  );
  const [dispoSeulement, setDispoSeulement] = useState(params.disponibles === "1");
  const [recherche, setRecherche] = useState("");

  const filtrees = activites.filter((a) => {
    if (recherche && !a.titre.toLowerCase().includes(recherche.toLowerCase())) return false;
    if (categorie !== "toutes" && a.categorie !== categorie) return false;
    if (dispoSeulement && estComplete(a)) return false;
    return true;
  });

  return (
    <View style={{ flex: 1 }}>
      <TextInput
        placeholder="Rechercher une activité..."
        value={recherche}
        onChangeText={setRecherche}
        style={styles.search}
      />

      <View style={styles.filtres}>
        {CATEGORIES.map((c) => (
          <Pressable
            key={c}
            onPress={() => setCategorie(c)}
            style={[styles.chip, categorie === c && styles.chipActive]}
          >
            <Text style={categorie === c ? styles.chipTextActive : styles.chipText}>{c}</Text>
          </Pressable>
        ))}
      </View>

      <Pressable onPress={() => setDispoSeulement(!dispoSeulement)} style={styles.toggle}>
        <Text style={{ fontWeight: "bold" }}>
          {dispoSeulement ? "✅ Disponibles seulement" : "☐ Disponibles seulement"}
        </Text>
      </Pressable>

      <Text style={{ paddingHorizontal: 16, marginBottom: 8 }}>{filtrees.length} activité(s)</Text>

      <FlatList
        data={filtrees}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <CarteActivite item={item} />}
        ListEmptyComponent={<Text style={{ textAlign: "center", marginTop: 20 }}>Aucune activité trouvée.</Text>}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  search: { backgroundColor: "#fff", padding: 12, marginHorizontal: 16, marginTop: 10, borderRadius: 10 },
  filtres: { flexDirection: "row", flexWrap: "wrap", padding: 10, gap: 8 },
  chip: { paddingHorizontal: 12, paddingVertical: 6, borderRadius: 20, backgroundColor: "#e0e0e0" },
  chipActive: { backgroundColor: "#007AFF" },
  chipText: { textTransform: "capitalize" },
  chipTextActive: { color: "#fff", textTransform: "capitalize", fontWeight: "bold" },
  toggle: { padding: 10, marginHorizontal: 16, marginBottom: 10, backgroundColor: "#fff", borderRadius: 10 },
});