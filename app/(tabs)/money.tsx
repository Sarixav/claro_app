import React, { useState } from "react";
import { ScrollView, View } from "react-native";
import { MoneyTabsSection } from "../../src/components/ui/money/MoneyTabsSection";
import { MoneySummaryCard } from "../../src/components/ui/MoneySummaryCard";
import { AddExpenseSheet } from "../../src/components/ui/sheets/AddExpenseSheet";
import { COLORS } from "../../src/theme/colors";
import { SPACING } from "../../src/theme/spacing";

export default function MoneyScreen() {
  const [isAddExpenseSheetOpen, setIsAddExpenseSheetOpen] = useState(false);

  return (
    <>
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
          <MoneySummaryCard
            availableAmount="1.250€"
            dailyLimit="40€"
            spentThisMonth="214€"
            totalMoney="5.695€"
            onFabPress={() => setIsAddExpenseSheetOpen(true)}
          />
        </View>

        <MoneyTabsSection />
      </ScrollView>

      <AddExpenseSheet
        visible={isAddExpenseSheetOpen}
        onClose={() => setIsAddExpenseSheetOpen(false)}
      />
    </>
  );
}