import { ImageBackground, Text, View } from "react-native";
import { COLORS } from "../../theme/colors";
import { RADIUS } from "../../theme/radius";
import { FloatingButton } from "./FloatingButton";

type MoneySummaryCardProps = {
  availableAmount: string;
  dailyLimit: string;
  spentThisMonth: string;
  totalMoney: string;
  onFabPress?: () => void;
};

export function MoneySummaryCard({
  availableAmount,
  dailyLimit,
  spentThisMonth,
  totalMoney,
  onFabPress,
}: MoneySummaryCardProps) {
  return (
    <ImageBackground
      source={require("../../../assets/images/feather-bg.png")}
      imageStyle={{ borderRadius: RADIUS.xl }}
      style={{
        borderRadius: RADIUS.xl,
        overflow: "visible",
        marginBottom: 52,
      }}
    >
      <View
        style={{
          padding: 28,
          backgroundColor: "rgba(255,255,255,0.18)",
          borderRadius: RADIUS.xl,
        }}
      >
        <Text
          style={{
            fontSize: 16,
            fontWeight: "600",
            color: COLORS.textPrimary,
            marginBottom: 18,
          }}
        >
          Total disponible este mes
        </Text>

        <Text
          style={{
            fontSize: 32,
            fontWeight: "700",
            color: COLORS.textPrimary,
            marginBottom: 28,
          }}
        >
          {availableAmount}
        </Text>

        <View style={{ gap: 14 }}>
          <View
            style={{
              flexDirection: "row",
              justifyContent: "space-between",
            }}
          >
            <Text style={{ fontSize: 16, color: COLORS.textPrimary }}>
              Gasto diario máx
            </Text>
            <Text
              style={{
                fontSize: 16,
                color: COLORS.textPrimary,
                fontWeight: "600",
              }}
            >
              {dailyLimit}
            </Text>
          </View>

          <View
            style={{
              flexDirection: "row",
              justifyContent: "space-between",
            }}
          >
            <Text style={{ fontSize: 16, color: COLORS.textPrimary }}>
              Gastado este mes
            </Text>
            <Text
              style={{
                fontSize: 16,
                color: COLORS.textPrimary,
                fontWeight: "600",
              }}
            >
              {spentThisMonth}
            </Text>
          </View>

          <View
            style={{
              flexDirection: "row",
              justifyContent: "space-between",
              marginTop: 6,
            }}
          >
            <Text
              style={{
                fontSize: 16,
                color: COLORS.textPrimary,
                fontWeight: "600",
              }}
            >
              Dinero total
            </Text>
            <Text
              style={{
                fontSize: 16,
                color: COLORS.textPrimary,
                fontWeight: "700",
              }}
            >
              {totalMoney}
            </Text>
          </View>
        </View>
      </View>

      <FloatingButton onPress={onFabPress} />
    </ImageBackground>
  );
}