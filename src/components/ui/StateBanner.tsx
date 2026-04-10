import { Text, View } from "react-native";
import { COLORS } from "../../theme/colors";
import { RADIUS } from "../../theme/radius";
import { SPACING } from "../../theme/spacing";

export function StateBanner({
  title,
  subtitle,
}: {
  title: string;
  subtitle: string;
}) {
  return (
    <View
      style={{
        backgroundColor: "#E8F7F5",
        borderRadius: RADIUS.lg,
        padding: SPACING.md,
        marginBottom: SPACING.md,
      }}
    >
      <Text
        style={{
          fontSize: 18,
          fontWeight: "600",
          color: COLORS.textPrimary,
        }}
      >
        {title}
      </Text>

      <Text
        style={{
          marginTop: 6,
          fontSize: 14,
          color: COLORS.textSecondary,
        }}
      >
        {subtitle}
      </Text>
    </View>
  );
}