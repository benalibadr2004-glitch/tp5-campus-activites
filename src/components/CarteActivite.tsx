import { Pressable, StyleSheet, Text } from "react-native";
import { Link } from "expo-router";
import { Activite, estComplete, placesRestantes } from "../data/activites";

export default function CarteActivite({ item }: { item: Activite }) {
  const complet = estComplete(item);
  return (
    <Link href={`/activites/${item.id}`} asChild>
      <Pressable style={styles.card}>
        <Text style={styles.titre}>{item.titre}</Text>
        <Text>{item.categorie}</Text>
        <Text style={complet ? styles.complet : styles.dispo}>
          {complet ? "Complet" : `${placesRestantes(item)} places restantes`}
        </Text>
      </Pressable>
    </Link>
  );
}
const styles = StyleSheet.create({
  card: { backgroundColor: "#fff", padding: 16, margin: 10, borderRadius: 12, elevation: 2 },
  titre: { fontSize: 18, fontWeight: "bold" },
  dispo: { color: "green", fontWeight: "bold" },
  complet: { color: "red", fontWeight: "bold" },
});