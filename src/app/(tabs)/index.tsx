import { Link } from "expo-router";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { activites, estComplete, placesRestantes } from "../../data/activites";

export default function Accueil() {
  const total = activites.length;
  const completes = activites.filter(estComplete).length;
  const avecPlaces = activites.filter((a) => !estComplete(a)).length;
  const totalRestes = activites.reduce((s, a) => s + placesRestantes(a), 0);

  return (
    <View style={styles.c}>
      <Text style={styles.titre}>CampusActivités</Text>
      <Text>{total} activités — {completes} complète — {avecPlaces} avec places</Text>
      <Text>{totalRestes} places restantes</Text>
      <Link href="/activites" asChild>
        <Pressable style={styles.btn}><Text style={styles.btnText}>Toutes les activités</Text></Pressable>
      </Link>
    </View>
  );
}
const styles = StyleSheet.create({
  c: { flex: 1, padding: 20 },
  titre: { fontSize: 28, fontWeight: "bold", marginBottom: 10 },
  btn: { backgroundColor: "#007AFF", padding: 14, borderRadius: 10, marginTop: 12 },
  btnText: { color: "#fff", textAlign: "center", fontWeight: "bold" },
});