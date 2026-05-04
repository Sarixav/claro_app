import { View } from "react-native";
import { COLORS } from "../../theme/colors";
import { SPACING } from "../../theme/spacing";
import { AppBar } from "./AppBar";

const formatCurrentDate = () => {
  const today = new Date();

  const day = today.getDate();
  const month = today.toLocaleDateString("es-ES", {
    month: "short",
  });

  const cleanMonth = month.replace(".", "");

  return `Hoy · ${day} ${cleanMonth}`;
};

export function DoubleAppBar() {
  return (
    <View
      style={{
        backgroundColor: COLORS.background,
        paddingTop: SPACING.sm,
        paddingBottom: SPACING.sm,
      }}
    >
      <AppBar
        title={formatCurrentDate()}
        leftIcon={require("../../../assets/images/icon_menu.png")}
        rightIcon={require("../../../assets/images/icon_campana.png")}
      />

      <AppBar
        leftIcon={require("../../../assets/images/icon_return.png")}
        rightIcon={require("../../../assets/images/icon_calendar.png")}
      />

      <View style={{ marginBottom: 30 }} />
    </View>
  );
}