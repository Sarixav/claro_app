import { ImageBackground, Text, View } from "react-native";
import { COLORS } from "../../theme/colors";
import { RADIUS } from "../../theme/radius";
import { FloatingButton } from "./FloatingButton";

type MoneySummaryCardProps = {
  availableAmount: string;
  dailyLimit: string;
  daysUntilPayday: string;
  spentThisMonth: string;
  earnedThisMonth: string;
  totalMoney: string;
  onFabPress?: () => void;
};

export function MoneySummaryCard({
  availableAmount,
  dailyLimit,
  daysUntilPayday,
  spentThisMonth,
  earnedThisMonth,
  totalMoney,
  onFabPress,
}: MoneySummaryCardProps) {
  return (
    <View style={{ marginBottom: 58, position: "relative" }}>
      <ImageBackground
        source={require("../../../assets/images/feather-bg.png")}
        imageStyle={{ borderRadius: RADIUS.xl }}
        style={{
          borderRadius: RADIUS.xl,
          overflow: "hidden",
        }}
      >
        <View
          style={{
            padding: 24,
            paddingBottom: 34,
            backgroundColor: "rgba(255,255,255,0.22)",
            borderRadius: RADIUS.xl,
          }}
        >
          <Text
            style={{
              fontSize: 15,
              fontWeight: "600",
              color: COLORS.textPrimary,
              marginBottom: 8,
            }}
          >
            Dinero disponible para usar
          </Text>

          <Text
            style={{
              fontSize: 34,
              fontWeight: "800",
              color: COLORS.textPrimary,
              marginBottom: 8,
              letterSpacing: -0.5,
            }}
          >
            {availableAmount}
          </Text>

          <Text
            style={{
              fontSize: 13,
              color: COLORS.textSecondary,
              lineHeight: 18,
              marginBottom: 22,
            }}
          >
            Después de apartar gastos, ahorros e imprevistos.
          </Text>

          <View
            style={{
              backgroundColor: "rgba(255,255,255,0.58)",
              borderRadius: 18,
              padding: 14,
              gap: 12,
            }}
          >
            <Row label="Puedes gastar al día" value={dailyLimit} strong />
            <Row label="Hasta tu próximo cobro" value={daysUntilPayday} />
            <Row label="Has ganado este mes" value={earnedThisMonth} />
            <Row label="Ya tienes apartado/gastado" value={spentThisMonth} />

            <View
              style={{
                height: 1,
                backgroundColor: "rgba(0,0,0,0.08)",
                marginVertical: 2,
              }}
            />

            <Row label="Dinero total que tienes" value={totalMoney} strong />
          </View>
        </View>
      </ImageBackground>

      <FloatingButton onPress={onFabPress} bottom={-29} />
    </View>
  );
}

function Row({
  label,
  value,
  strong = false,
}: {
  label: string;
  value: string;
  strong?: boolean;
}) {
  return (
    <View
      style={{
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        gap: 16,
      }}
    >
      <Text
        style={{
          flex: 1,
          fontSize: 14,
          color: COLORS.textPrimary,
          fontWeight: strong ? "700" : "500",
        }}
      >
        {label}
      </Text>

      <Text
        style={{
          fontSize: 14,
          color: COLORS.textPrimary,
          fontWeight: strong ? "800" : "600",
        }}
      >
        {value}
      </Text>
    </View>
  );
}