import { ScrollView, Text, View } from "react-native";
import { HomeTasksList } from "../../src/components/ui/home/HomeTasksList";
import { OverviewCard } from "../../src/components/ui/OverviewCard";
import { COLORS } from "../../src/theme/colors";
import { SPACING } from "../../src/theme/spacing";

export default function HomeScreen() {
  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: COLORS.background }}
      contentContainerStyle={{
        paddingHorizontal: SPACING.md,
        paddingTop: SPACING.md,
        paddingBottom: SPACING.xl,
      }}
      showsVerticalScrollIndicator={false}
    >
      <Text
        style={{
          fontSize: 22,
          fontWeight: "600",
          color: COLORS.textPrimary,
          marginBottom: SPACING.md,
        }}
      >
      </Text>

      <View style={{ marginBottom: SPACING.lg }}>
        <OverviewCard
          userName="Sara"
          statusText="Todo bajo control"
          availableAmount="1.250€"
          totalMoney="5.695€"
        />
      </View>

      

      <HomeTasksList />
    </ScrollView>
  );
}