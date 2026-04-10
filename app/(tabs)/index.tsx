import { ScrollView, Text, View } from "react-native";
import { AppBar } from "../../src/components/ui/AppBar";
import { MoneySummaryCard } from "../../src/components/ui/MoneySummaryCard";
import { OverviewCard } from "../../src/components/ui/OverviewCard";
import { TasksSummaryCard } from "../../src/components/ui/TasksSummaryCard";
import { COLORS } from "../../src/theme/colors";
import { SPACING } from "../../src/theme/spacing";

export default function HomeScreen() {
  return (
    <View style={{ flex: 1, backgroundColor: COLORS.background }}>
      <AppBar
        title="Hoy · 3 Abr"
        leftIcon={require("../../assets/images/icon_menu.png")}
        rightIcon={require("../../assets/images/icon_campana.png")}
      />

      <AppBar
        leftIcon={require("../../assets/images/icon_return.png")}
        rightIcon={require("../../assets/images/icon_calendar.png")}
      />

      <ScrollView
        contentContainerStyle={{ padding: SPACING.md }}
        showsVerticalScrollIndicator={false}
      >
        <Text style={{ fontSize: 22, marginBottom: 16 }}></Text>

        <OverviewCard
          userName="Sara"
          statusText="Todo bajo control"
          availableAmount="1.250€"
          totalMoney="5.695€"
        />

        <MoneySummaryCard
          availableAmount="1.250€"
          dailyLimit="40€"
          spentThisMonth="214€"
          totalMoney="5.695€"
        />

        <TasksSummaryCard
          remainingTasks={3}
          completedTasks={2}
          pendingTasks={3}
          taskTime="1h 40m"
          freeTime="3h 10m"
        />
      </ScrollView>
    </View>
  );
}