import { Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function MedicosScreen() {
  const medicos = [
    {
      id: 1,
      nome: "Dr. Kalini Jithma",
      especialidade: "Veterinary Behavioral",
      nota: 4.8,
      distancia: "12 km",
      foto: "assets/images/image.png",
    },
    {
      id: 2,
      nome: "Dr. D. Deshapriya",
      especialidade: "Veterinary Surgery",
      nota: 4.9,
      distancia: "8 km",
      foto: "assets/images/image (1).png",
    },
    {
      id: 3,
      nome: "Dr. D. Deshapriya",
      especialidade: "Veterinary Surgery",
      nota: 4.9,
      distancia: "8 km",
      foto: "assets/images/image (1).png",
    },
    {
      id: 4,
      nome: "Dr. D. Deshapriya",
      especialidade: "Veterinary Surgery",
      nota: 4.9,
      distancia: "8 km",
      foto: "assets/images/image (1).png",
    },
  ];

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Consultas</Text>
      <ScrollView contentContainerStyle={styles.grid}>
        {medicos.map((medico) => (
          <View key={medico.id} style={styles.card}>
            <Image source={{ uri: medico.foto }} style={styles.image} />
            <Text style={styles.name}>{medico.nome}</Text>
            <Text style={styles.specialty}>{medico.especialidade}</Text>
            <View style={styles.infoRow}>
              <Text style={styles.info}>⭐ {medico.nota}</Text>
              <Text style={styles.info}>📍 {medico.distancia}</Text>
            </View>
          </View>
        ))}
      </ScrollView>
      <TouchableOpacity style={styles.button}>
        <Text style={styles.buttonText}>Próximo</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#FFFAD9", padding: 20 },
  title: { fontSize: 22, fontWeight: "bold", marginBottom: 20, color: "#000" },
  grid: { flexDirection: "row", flexWrap: "wrap", justifyContent: "space-between" },
  card: {
    backgroundColor: "#D9A9F7",
    borderRadius: 20,
    padding: 15,
    alignItems: "center",
    marginBottom: 20,
    width: "47%",
  },
  image: { width: 80, height: 80, borderRadius: 40, marginBottom: 10 },
  name: { fontWeight: "bold", color: "#fff", textAlign: "center" },
  specialty: { fontSize: 12, color: "#fff", marginBottom: 8, textAlign: "center" },
  infoRow: { flexDirection: "row", justifyContent: "space-between", width: "80%" },
  info: { color: "#fff", fontSize: 12 },
  button: {
    backgroundColor: "#8A2BE2",
    padding: 15,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 10,
  },
  buttonText: { color: "#fff", fontWeight: "bold", fontSize: 16 },
});
