import { ImageBackground, Text, View } from "react-native";
import { COLORS } from "../../theme/colors";
import { RADIUS } from "../../theme/radius";
import { SPACING } from "../../theme/spacing";

type OverviewCardProps = {
  userName: string;
  statusText: string;
  availableAmount: string;
  totalMoney: string;
};

export function OverviewCard({
  userName,
  statusText,
  availableAmount,
  totalMoney,
}: OverviewCardProps) {
  return (
    <ImageBackground
      source={require("../../../assets/images/feather-bg.png")}
      imageStyle={{ borderRadius: RADIUS.xl }}
      style={{
        borderRadius: RADIUS.xl,
        overflow: "hidden",
        marginBottom: SPACING.lg,
      }}
    >
      <View
        style={{
          padding: 28,
          backgroundColor: "rgba(255,255,255,0.18)",
        }}
      >
        <Text
          style={{
            fontSize: 20,
            fontWeight: "700",
            color: COLORS.textPrimary,
            marginBottom: 2,
          }}
        >
          ¡Hola Sara!
        </Text>

        <Text
          style={{
            fontSize: 14,
            color: COLORS.textPrimary,
            marginBottom: 18,
          }}
        >
          {statusText}
        </Text>

        <Text
          style={{
            fontSize: 28,
            fontWeight: "700",
            color: COLORS.textPrimary,
            marginBottom: 4,
          }}
        >
          {availableAmount}
        </Text>

        <Text
          style={{
            fontSize: 14,
            color: COLORS.textPrimary,
            marginBottom: 28,
          }}
        >
          Disponible este mes
        </Text>

        <View
          style={{
            flexDirection: "row",
            justifyContent: "space-between",
            alignItems: "flex-end",
          }}
        >
          <Text
            style={{
              fontSize: 14,
              fontWeight: "600",
              color: COLORS.textPrimary,
            }}
          >
            Dinero total
          </Text>

          <Text
            style={{
              fontSize: 14,
              fontWeight: "700",
              color: COLORS.textPrimary,
            }}
          >
            {totalMoney}
          </Text>
        </View>
      </View>
    </ImageBackground>
  );
}