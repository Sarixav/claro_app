import { createClient } from "@supabase/supabase-js";
import React, { useEffect, useState } from "react";
import { ScrollView, View } from "react-native";
import { HomeTasksList } from "../../src/components/ui/home/HomeTasksList";
import { OverviewCard } from "../../src/components/ui/OverviewCard";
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

type Task = {
  completed: boolean;
  task_date: string | null;
  is_important: boolean;
};

export default function HomeScreen() {
  const [availableAmount, setAvailableAmount] = useState("0 €");
  const [dailyLimit, setDailyLimit] = useState("0 €");
  const [totalMoney, setTotalMoney] = useState("0 €");
  const [importantTasks, setImportantTasks] = useState(0);
  const [pendingTasks, setPendingTasks] = useState(0);
  const [statusText, setStatusText] = useState("Cargando tu resumen...");

  const formatMoney = (value: number) => {
    const safeValue = Math.round(value * 100) / 100;
    return `${safeValue} €`;
  };

  const formatDateForCompare = (date: Date) => {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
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
      console.log("❌ ERROR SETTINGS HOME:", error.message);
      return null;
    }

    if (!data || data.length === 0) {
      console.log("❌ No hay ajustes creados");
      return null;
    }

    return data[0] as UserSettings;
  };

  const getHomeSummary = async () => {
    const settings = await getSettings();

    if (!settings) return;

    const todayString = formatDateForCompare(new Date());

    const [
      movementsResult,
      fixedResult,
      unexpectedResult,
      savingsResult,
      tasksResult,
    ] = await Promise.all([
      supabase.from("movements").select("type, amount, created_at"),
      supabase.from("fixed_expenses").select("amount, checked"),
      supabase.from("unexpected_expenses").select("amount"),
      supabase.from("savings_goals").select("saved_amount, is_general"),
      supabase
        .from("tasks")
        .select("completed, task_date, is_important")
        .eq("task_date", todayString),
    ]);

    if (movementsResult.error) {
      console.log("❌ ERROR HOME MOVIMIENTOS:", movementsResult.error.message);
      return;
    }

    if (fixedResult.error) {
      console.log("❌ ERROR HOME GASTOS FIJOS:", fixedResult.error.message);
      return;
    }

    if (unexpectedResult.error) {
      console.log("❌ ERROR HOME IMPREVISTOS:", unexpectedResult.error.message);
      return;
    }

    if (savingsResult.error) {
      console.log("❌ ERROR HOME AHORROS:", savingsResult.error.message);
      return;
    }

    if (tasksResult.error) {
      console.log("❌ ERROR HOME TAREAS:", tasksResult.error.message);
      return;
    }

    const movements = (movementsResult.data as Movement[]) || [];
    const fixedExpenses = (fixedResult.data as FixedExpense[]) || [];
    const unexpectedExpenses =
      (unexpectedResult.data as UnexpectedExpense[]) || [];
    const savings = (savingsResult.data as SavingGoal[]) || [];
    const tasks = (tasksResult.data as Task[]) || [];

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
    const ratio = total > 0 ? available / total : 0;

let message = "";

if (ratio >= 0.5) {
  message = "Vas con margen. Puedes seguir tranquila.";
} else if (ratio >= 0.3) {
  message = "Todo va bastante equilibrado.";
} else if (ratio >= 0.15) {
  message = "Vas algo justa, pero aún tienes margen.";
} else if (ratio >= 0.05) {
  message = "Mejor ir con calma estos días.";
} else {
  message = "Toca priorizar lo importante. Sin agobios.";
}



    const daysLeft = getDaysUntilNextPayday(Number(settings.payday));
    const daily = available / daysLeft;

    const importantToday = tasks.filter(
      (task) => task.is_important && !task.completed
    ).length;

    const pendingToday = tasks.filter((task) => !task.completed).length;

    setAvailableAmount(formatMoney(available));
    setDailyLimit(formatMoney(daily));
    setTotalMoney(formatMoney(total));
    setImportantTasks(importantToday);
    setPendingTasks(pendingToday);

    if (importantToday > 0) {
      setStatusText(`Tienes ${importantToday} tarea imprescindible para hoy.`);
    } else if (pendingToday > 0) {
      setStatusText("Tienes tareas pendientes, pero nada imprescindible.");
    } else {
      setStatusText("Todo bajo control por ahora.");
    }
  };

  useEffect(() => {
    getHomeSummary();
  }, []);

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
        <OverviewCard
          userName="Sara"
          statusText={statusText}
          availableAmount={availableAmount}
          dailyLimit={dailyLimit}
          importantTasks={importantTasks}
          pendingTasks={pendingTasks}
          totalMoney={totalMoney}
        />
      </View>

      <HomeTasksList />
    </ScrollView>
  );
}