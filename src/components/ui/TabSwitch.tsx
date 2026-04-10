import { Pressable, Text, View } from "react-native";
import { COLORS } from "../../theme/colors";
import { RADIUS } from "../../theme/radius";
import { SPACING } from "../../theme/spacing";

type TabSwitchProps = {
  tabs: string[];
  activeTab: string;
  onChange?: (tab: string) => void;
};

export function TabSwitch({ tabs, activeTab, onChange }: TabSwitchProps) {
  return (
    <View
      style={{
        flexDirection: "row",
        backgroundColor: COLORS.surface,
        borderRadius: RADIUS.md,
        padding: 4,
        marginBottom: SPACING.md,
      }}
    >
      {tabs.map((tab) => {
        const active = tab === activeTab;

        return (
          <Pressable
            key={tab}
            onPress={() => onChange?.(tab)}
            style={{
              flex: 1,
              paddingVertical: 10,
              borderRadius: RADIUS.md,
              backgroundColor: active ? "#E8F7F5" : "transparent",
              alignItems: "center",
            }}
          >
            <Text
              style={{
                fontSize: 14,
                fontWeight: active ? "600" : "400",
                color: active ? COLORS.primary : COLORS.textSecondary,
              }}
            >
              {tab}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}