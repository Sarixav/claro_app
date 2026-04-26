import { View } from "react-native";
import { COLORS } from "../../theme/colors";
import { SPACING } from "../../theme/spacing";
import { AppBar } from "./AppBar";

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
        title="Hoy · 3 Abr"
        leftIcon={require("../../../assets/images/icon_menu.png")}
        rightIcon={require("../../../assets/images/icon_campana.png")}
      />

      

      <AppBar
        leftIcon={require("../../../assets/images/icon_return.png")}
        rightIcon={require("../../../assets/images/icon_calendar.png")}
      />
      <View style={{ marginBottom: 30,  }} />
    </View>
  );
}