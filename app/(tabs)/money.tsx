import { createClient } from "@supabase/supabase-js";
import React, { useEffect, useState } from "react";
import { ScrollView, View } from "react-native";
import { LastMovements } from "../../components/ui/LastMovements";
import { MoneyTabsSection } from "../../src/components/ui/money/MoneyTabsSection";
import { MoneySummaryCard } from "../../src/components/ui/MoneySummaryCard";
import { AddExpenseSheet } from "../../src/components/ui/sheets/AddExpenseSheet";
import { COLORS } from "../../src/theme/colors";
import { SPACING } from "../../src/theme/spacing";

const supabaseUrl = process.env.EXPO_PUBLIC_SUPABASE_URL!;
const supabaseKey = process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY!;
const supabase = createClient(supabaseUrl, supabaseKey);

type Movement = {
  type: "expense" | "income";
  amount: number;
  created_at: string;
};

type FixedExpense = {
  amount: number;
  checked: boolean;
};

type UnexpectedExpense = {
  amount: number;
};

type SavingGoal = {
  saved_amount: number;
  is_general: boolean;
};

type UserSettings = {
  monthly_income: number;
  payday: number;
  current_available_money: number;
};

export default function MoneyScreen() {
  const [isAddExpenseSheetOpen, setIsAddExpenseSheetOpen] = useState(false);
  const [refreshKey, setRefreshKey] = useState(0);

  const [availableAmount, setAvailableAmount] = useState("0 €");
  const [dailyLimit, setDailyLimit] = useState("0 €");
  const [daysUntilPayday, setDaysUntilPayday] = useState("0 días");
  const [spentThisMonth, setSpentThisMonth] = useState("0 €");
  const [earnedThisMonth, setEarnedThisMonth] = useState("0 €");
  const [totalMoney, setTotalMoney] = useState("0 €");

  const formatMoney = (value: number) => {
    const safeValue = Math.round(value * 100) / 100;
    return `${safeValue} €`;
  };

  const isCurrentMonth = (dateString: string) => {
    const date = new Date(dateString);
    const today = new Date();

    return (
      date.getMonth() === today.getMonth() &&
      date.getFullYear() === today.getFullYear()
    );
  };

  const getDaysUntilNextPayday = (payday: number) => {
    const today = new Date();

    let nextPayday = new Date(today.getFullYear(), today.getMonth(), payday);

    if (today.getDate() >= payday) {
      nextPayday = new Date(today.getFullYear(), today.getMonth() + 1, payday);
    }

    const difference = nextPayday.getTime() - today.getTime();
    const days = Math.ceil(difference / (1000 * 60 * 60 * 24));

    return Math.max(1, days);
  };

  const getSettings = async () => {
    const { data, error } = await supabase
      .from("user_settings")
      .select("monthly_income, payday, current_available_money")
      .order("created_at", { ascending: true })
      .limit(1);

    if (error) {
      console.log("❌ ERROR SETTINGS:", error.message);
      return null;
    }

    if (!data || data.length === 0) {
      console.log("❌ No hay ajustes creados");
      return null;
    }

    return data[0] as UserSettings;
  };

  const getMoneySummary = async () => {
    const settings = await getSettings();

    if (!settings) return;

    const [movementsResult, fixedResult, unexpectedResult, savingsResult] =
      await Promise.all([
        supabase.from("movements").select("type, amount, created_at"),
        supabase.from("fixed_expenses").select("amount, checked"),
        supabase.from("unexpected_expenses").select("amount"),
        supabase.from("savings_goals").select("saved_amount, is_general"),
      ]);

    if (movementsResult.error) {
      console.log("❌ ERROR RESUMEN MOVIMIENTOS:", movementsResult.error.message);
      return;
    }

    if (fixedResult.error) {
      console.log("❌ ERROR RESUMEN GASTOS FIJOS:", fixedResult.error.message);
      return;
    }

    if (unexpectedResult.error) {
      console.log("❌ ERROR RESUMEN IMPREVISTOS:", unexpectedResult.error.message);
      return;
    }

    if (savingsResult.error) {
      console.log("❌ ERROR RESUMEN AHORROS:", savingsResult.error.message);
      return;
    }

    const movements = (movementsResult.data as Movement[]) || [];
    const fixedExpenses = (fixedResult.data as FixedExpense[]) || [];
    const unexpectedExpenses =
      (unexpectedResult.data as UnexpectedExpense[]) || [];
    const savings = (savingsResult.data as SavingGoal[]) || [];

    const monthlyMovements = movements.filter((movement) =>
      isCurrentMonth(movement.created_at)
    );

    const incomeFromMovements = monthlyMovements
      .filter((movement) => movement.type === "income")
      .reduce((acc, movement) => acc + Number(movement.amount), 0);

    const expensesFromMovements = monthlyMovements
      .filter((movement) => movement.type === "expense")
      .reduce((acc, movement) => acc + Number(movement.amount), 0);

    const paidFixedExpenses = fixedExpenses
      .filter((item) => item.checked)
      .reduce((acc, item) => acc + Number(item.amount), 0);

    const unexpectedTotal = unexpectedExpenses.reduce(
      (acc, item) => acc + Number(item.amount),
      0
    );

    const generalSavings = savings
      .filter((item) => item.is_general)
      .reduce((acc, item) => acc + Number(item.saved_amount), 0);

    const earned = Number(settings.monthly_income) + incomeFromMovements;
    const total = Number(settings.current_available_money) + earned;
    const spent = expensesFromMovements + paidFixedExpenses + unexpectedTotal;
    const available = total - spent - generalSavings;

    const daysLeft = getDaysUntilNextPayday(Number(settings.payday));
    const daily = available / daysLeft;

    setEarnedThisMonth(formatMoney(earned));
    setSpentThisMonth(formatMoney(spent));
    setTotalMoney(formatMoney(total));
    setAvailableAmount(formatMoney(available));
    setDailyLimit(formatMoney(daily));
    setDaysUntilPayday(daysLeft === 1 ? "1 día" : `${daysLeft} días`);
  };

  useEffect(() => {
    getMoneySummary();
  }, [refreshKey]);

  const refreshMoneyScreen = () => {
    setRefreshKey((prev) => prev + 1);
  };

  const handleCloseAddExpenseSheet = () => {
    setIsAddExpenseSheetOpen(false);
    refreshMoneyScreen();
  };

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
            availableAmount={availableAmount}
            dailyLimit={dailyLimit}
            daysUntilPayday={daysUntilPayday}
            earnedThisMonth={earnedThisMonth}
            spentThisMonth={spentThisMonth}
            totalMoney={totalMoney}
            onFabPress={() => setIsAddExpenseSheetOpen(true)}
          />
        </View>

        <LastMovements refreshKey={refreshKey} />

        <View style={{ height: SPACING.lg }} />

        <MoneyTabsSection onChange={refreshMoneyScreen} />
      </ScrollView>

      <AddExpenseSheet
        visible={isAddExpenseSheetOpen}
        onClose={handleCloseAddExpenseSheet}
      />
    </>
  );
}