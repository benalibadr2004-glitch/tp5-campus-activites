import { useLocalSearchParams, useRouter } from "expo-router";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { useInscriptions } from "../../context/InscriptionsContext";
import { activites, estComplete, placesRestantes } from "../../data/activites";

export default function Detail() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const { isInscrit, toggle } = useInscriptions();
  const activite = activites.find((a) => a.id === id);

  if (!activite) {
    return (
      <View style={styles.c}>
        <Text style={styles.titre}>Activité introuvable</Text>
        <Pressable onPress={() => router.back()} style={styles.btn}>
          <Text style={styles.btnText}>Retour</Text>
        </Pressable>
      </View>
    );
  }

  const complet = estComplete(activite);
  const inscrit = isInscrit(activite.id);

  return (
    <View style={styles.c}>
      <Text style={styles.titre}>{activite.titre}</Text>
      <Text style={styles.cat}>{activite.categorie}</Text>
      <Text style={styles.desc}>{activite.description}</Text>
      <Text style={styles.info}>Capacité: {activite.capacite}</Text>
      <Text style={styles.info}>Inscrits: {activite.inscrits}</Text>
      <Text style={complet ? styles.complet : styles.dispo}>
        {complet ? "Complet" : `${placesRestantes(activite)} places restantes`}
      </Text>
      {inscrit && <Text style={styles.inscrit}>✅ Vous êtes inscrit à cette activité</Text>}

      <Pressable
        onPress={() => toggle(activite.id)}
        disabled={complet && !inscrit}
        style={[styles.btn, { backgroundColor: inscrit ? "#FF3B30" : complet ? "#999" : "#34C759" }]}
      >
        <Text style={styles.btnText}>
          {inscrit ? "Se désinscrire" : complet ? "Complet - Inscription impossible" : "S'inscrire"}
        </Text>
      </Pressable>

      <Pressable onPress={() => router.back()} style={styles.btn}>
        <Text style={styles.btnText}>Retour aux activités</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  c: { flex: 1, padding: 20 },
  titre: { fontSize: 24, fontWeight: "bold" },
  cat: { fontSize: 16, color: "#666", textTransform: "capitalize", marginVertical: 6 },
  desc: { fontSize: 16, marginVertical: 12 },
  info: { fontSize: 16, marginBottom: 4 },
  dispo: { fontSize: 16, color: "green", fontWeight: "bold" },
  complet: { fontSize: 16, color: "red", fontWeight: "bold" },
  inscrit: { fontSize: 16, color: "green", fontWeight: "bold", marginTop: 10 },
  btn: { backgroundColor: "#007AFF", padding: 14, borderRadius: 10, marginTop: 20 },
  btnText: { color: "#fff", textAlign: "center", fontWeight: "bold" },
});