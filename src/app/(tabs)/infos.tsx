import { Text, View } from "react-native";
export default function Infos() {
  return (
    <View style={{ flex: 1, padding: 20 }}>
      <Text style={{ fontSize: 20, fontWeight: "bold" }}>Faculté des Sciences Appliquées - Ouarzazate</Text>
      <Text style={{ marginTop: 10 }}>Module: IAIL S5 - Développement mobile</Text>
      <Text>Données locales uniquement.</Text>
    </View>
  );
}