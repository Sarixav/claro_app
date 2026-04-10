import { Text, View } from "react-native";
import { COLORS } from "../../theme/colors";
import { RADIUS } from "../../theme/radius";
import { SPACING } from "../../theme/spacing";

type MoneyCardProps = {
  title: string;
  amount: string;
  dailyLimit: string;
  status?: string;
};

export function MoneyCard({
  title,
  amount,
  dailyLimit,
  status = "Vas bien hoy",
}: MoneyCardProps) {
  return (
    <View
      style={{
        backgroundColor: COLORS.surface,
        borderRadius: RADIUS.lg,
        padding: SPACING.md,
        marginBottom: SPACING.md,
        shadowColor: "#000",
        shadowOpacity: 0.05,
        shadowRadius: 8,
        elevation: 2,
      }}
    >
      <Text
        style={{
          fontSize: 14,
          color: COLORS.textSecondary,
          marginBottom: 8,
        }}
      >
        {title}
      </Text>

      <Text
        style={{
          fontSize: 32,
          fontWeight: "700",
          color: COLORS.textPrimary,
          marginBottom: 6,
        }}
      >
        {amount}
      </Text>

      <Text
        style={{
          fontSize: 14,
          color: COLORS.textSecondary,
          marginBottom: 14,
        }}
      >
        Puedes gastar hoy:{" "}
        <Text style={{ color: COLORS.primary, fontWeight: "600" }}>
          {dailyLimit}
        </Text>
      </Text>

      <View
        style={{
          alignSelf: "flex-start",
          backgroundColor: "#E8F7F5",
          paddingVertical: 6,
          paddingHorizontal: 10,
          borderRadius: 999,
        }}
      >
        <Text
          style={{
            fontSize: 12,
            fontWeight: "500",
            color: COLORS.primary,
          }}
        >
          {status}
        </Text>
      </View>
    </View>
  );
}