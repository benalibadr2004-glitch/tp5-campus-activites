import { FlatList, Text, View } from "react-native";
import CarteActivite from "../../components/CarteActivite";
import { useInscriptions } from "../../context/InscriptionsContext";
import { activites } from "../../data/activites";

export default function MesInscriptions() {
  const { inscrits } = useInscriptions();
  const miennes = activites.filter((a) => inscrits.includes(a.id));
  return (
    <View style={{ flex: 1 }}>
      <Text style={{ padding: 16, fontSize: 18, fontWeight: "bold" }}>
        Mes inscriptions ({miennes.length})
      </Text>
      <FlatList
        data={miennes}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <CarteActivite item={item} />}
        ListEmptyComponent={<Text style={{ textAlign: "center", marginTop: 20 }}>Aucune inscription pour le moment.</Text>}
      />
    </View>
  );
}