import { Pressable, Text, View } from "react-native";
import { COLORS } from "../../theme/colors";
import { SPACING } from "../../theme/spacing";

type TabSwitchProps = {
  tabs: string[];
  activeTab: string;
  onChange?: (tab: string) => void;
};

export function TabSwitch({
  tabs,
  activeTab,
  onChange,
}: TabSwitchProps) {
  return (
    <View
      style={{
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: COLORS.surface,
        borderRadius:  999,
        padding: 4,
        marginBottom: SPACING.md,
      }}
    >
      {tabs.map((tab) => {
        const isActive = tab === activeTab;

        return (
          <Pressable
            key={tab}
            onPress={() => onChange?.(tab)}
            style={{
              flex: 1,
              minHeight: 40,
              paddingVertical: 10,
              paddingHorizontal: 8,
              borderRadius:  999,
              backgroundColor: isActive ? "#E8F7F5" : "transparent",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Text
              numberOfLines={1}
              style={{
                fontSize: 13,
                fontWeight: isActive ? "600" : "500",
                color: isActive ? COLORS.primary : COLORS.textSecondary,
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