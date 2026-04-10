import { Text, View } from "react-native";
import { COLORS } from "../../src/theme/colors";

export default function SettingsScreen() {
  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: COLORS.background,
      }}
    >
      <Text style={{ fontSize: 24, color: COLORS.primary }}>Configuración</Text>
    </View>
  );
}