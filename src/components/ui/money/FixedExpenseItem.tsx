import { Pressable, Text, View } from "react-native";
import { COLORS } from "../../../theme/colors";
import { SPACING } from "../../../theme/spacing";

type FixedExpenseItemProps = {
  title: string;
  category: string;
  amount: string;
  checked?: boolean;
  onPress?: () => void;       // editar
  onToggle?: () => void;      // marcar pagado
};

export function FixedExpenseItem({
  title,
  category,
  amount,
  checked = false,
  onPress,
  onToggle,
}: FixedExpenseItemProps) {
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
      <View style={{ flexDirection: "row", alignItems: "center", flex: 1 }}>
        
        {/* 🔘 CHECKBOX CLICKABLE */}
        <Pressable
          onPress={onToggle}
          style={{
            width: 24,
            height: 24,
            borderRadius: 6,
            backgroundColor: checked ? COLORS.primary : "#E8F7F5",
            alignItems: "center",
            justifyContent: "center",
            marginRight: SPACING.md,
          }}
        >
          {checked && (
            <Text
              style={{
                color: "#FFFFFF",
                fontSize: 14,
                fontWeight: "700",
                lineHeight: 16,
              }}
            >
              ✓
            </Text>
          )}
        </Pressable>

        <View style={{ flex: 1 }}>
          <Text
            style={{
              fontSize: 16,
              fontWeight: "600",
              color: COLORS.textPrimary,
              marginBottom: 2,
            }}
          >
            {title}
          </Text>

          <Text
            style={{
              fontSize: 12,
              color: COLORS.textSecondary,
            }}
          >
            {category}
          </Text>
        </View>
      </View>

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