import { ScrollView, View } from "react-native";
import { TasksTabsSection } from "../../src/components/ui/tasks/TasksTabsSection";
import { TasksSummaryCard } from "../../src/components/ui/TasksSummaryCard";
import { COLORS } from "../../src/theme/colors";
import { SPACING } from "../../src/theme/spacing";

export default function TasksScreen() {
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
      <View style={{ marginBottom: SPACING.lg }}>
        <TasksSummaryCard
          remainingTasks={3}
          completedTasks={2}
          pendingTasks={3}
          taskTime="1h 40m"
          freeTime="3h 10m"
        />
      </View>

      <TasksTabsSection />
    </ScrollView>
  );
}