import { Pressable, Text, View } from "react-native";
import { COLORS } from "../../../theme/colors";
import { SPACING } from "../../../theme/spacing";

type TaskItemProps = {
  title: string;
  category: string;
  timeRange: string;
  duration: string;
  checked?: boolean;
  showCheck?: boolean;
  onPress?: () => void;
  onToggle?: () => void;
};

export function TaskItem({
  title,
  category,
  timeRange,
  duration,
  checked = false,
  showCheck = true,
  onPress,
  onToggle,
}: TaskItemProps) {
  return (
    <Pressable
      onPress={onPress}
      style={{
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        paddingHorizontal: SPACING.md,
        paddingVertical: SPACING.md,
        backgroundColor: COLORS.background,
        borderBottomWidth: 1,
        borderBottomColor: "#EAEAEA",
      }}
    >
      <View style={{ flexDirection: "row", alignItems: "center", flex: 1 }}>
        {showCheck && (
          <Pressable
            onPress={(event) => {
              event.stopPropagation();
              onToggle?.();
            }}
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
        )}

        <View style={{ flex: 1 }}>
          <Text
            style={{
              fontSize: 16,
              fontWeight: "600",
              color: checked ? "#999999" : COLORS.textPrimary,
              marginBottom: 2,
              textDecorationLine: checked ? "line-through" : "none",
            }}
          >
            {title}
          </Text>

          <Text
            style={{
              fontSize: 12,
              color: COLORS.textSecondary,
              textDecorationLine: checked ? "line-through" : "none",
            }}
          >
            {category} • {timeRange}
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
            color: checked ? "#999999" : COLORS.textPrimary,
            marginRight: 12,
            textDecorationLine: checked ? "line-through" : "none",
          }}
        >
          {duration}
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