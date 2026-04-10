import { Text, View } from "react-native";
import { COLORS } from "../../theme/colors";
import { RADIUS } from "../../theme/radius";
import { SPACING } from "../../theme/spacing";

type SnackbarProps = {
  message: string;
};

export function Snackbar({ message }: SnackbarProps) {
  return (
    <View
      style={{
        backgroundColor: COLORS.primary,
        borderRadius: RADIUS.md,
        paddingVertical: 12,
        paddingHorizontal: SPACING.md,
        alignSelf: "center",
      }}
    >
      <Text
        style={{
          color: "#FFFFFF",
          fontSize: 14,
          fontWeight: "500",
        }}
      >
        {message}
      </Text>
    </View>
  );
}