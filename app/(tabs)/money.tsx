import { Text, View } from "react-native";

export default function MoneyScreen() {
  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#FAFAF8",
      }}
    >
      
      <Text style={{ fontSize: 24, color: "#21A99B", fontWeight: "600" }}>
        Dinero
      </Text>

      <Text style={{ marginTop: 10, fontSize: 16, color: "#444" }}>
        Aquí irá tu resumen financiero
      </Text>

       
    </View>
  );
}