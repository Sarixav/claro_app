import { Pressable, Text, View } from "react-native";
import { COLORS } from "../../../theme/colors";
import { SPACING } from "../../../theme/spacing";

type UnexpectedExpenseItemProps = {
  title: string;
  amount: string;
  onPress?: () => void;
};

export function UnexpectedExpenseItem({
  title,
  amount,
  onPress,
}: UnexpectedExpenseItemProps) {
  return (
    <Pressable
      onPress={onPress}
      style={{
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        paddingHorizontal: SPACING.md,
        paddingVertical: SPACING.md,
        backgroundColor: "#FFFFFF",
        borderTopWidth: 1,
        borderTopColor: "#EAEAEA",
      }}
    >
      <Text
        style={{
          flex: 1,
          fontSize: 16,
          fontWeight: "600",
          color: COLORS.textPrimary,
        }}
      >
        {title}
      </Text>

      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          marginLeft: SPACING.md,
        }}
      >
        <Text
          style={{
            fontSize: 16,
            fontWeight: "600",
            color: COLORS.textPrimary,
            marginRight: 12,
          }}
        >
          {amount}
        </Text>

        <Text
          style={{
            fontSize: 18,
            color: COLORS.textSecondary,
          }}
        >
          ›
        </Text>
      </View>
    </Pressable>
  );
}