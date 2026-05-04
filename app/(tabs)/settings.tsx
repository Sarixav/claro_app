import { createClient } from "@supabase/supabase-js";
import React, { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Pressable,
  ScrollView,
  Text,
  View,
} from "react-native";
import { Button } from "../../src/components/ui/Button";
import { Input } from "../../src/components/ui/Input";
import { BottomSheet } from "../../src/components/ui/sheets/BottomSheet";
import { COLORS } from "../../src/theme/colors";
import { RADIUS } from "../../src/theme/radius";
import { SPACING } from "../../src/theme/spacing";

const supabaseUrl = process.env.EXPO_PUBLIC_SUPABASE_URL!;
const supabaseKey = process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY!;
const supabase = createClient(supabaseUrl, supabaseKey);

type UserSettings = {
  id: string;
  monthly_income: number;
  payday: number;
  current_available_money: number;
  day_start_time: string;
  day_end_time: string;
  default_task_duration: number;
  task_reminder_minutes: number;
  daily_task_goal: number;
  max_important_tasks: number;
  preferred_task_moment: string;
  work_minutes_per_day: number;
};

type SettingKey =
  | "monthly_income"
  | "payday"
  | "current_available_money"
  | "day_start_time"
  | "day_end_time"
  | "default_task_duration"
  | "task_reminder_minutes"
  | "daily_task_goal"
  | "max_important_tasks"
  | "preferred_task_moment"
  | "work_minutes_per_day";

const labels: Record<SettingKey, string> = {
  monthly_income: "Ingreso mensual aprox",
  payday: "Día de cobro",
  current_available_money: "Dinero disponible ahora",
  day_start_time: "Hora inicio de día",
  day_end_time: "Hora fin de día",
  default_task_duration: "Duración de tareas por defecto",
  task_reminder_minutes: "Recordatorio antes de tareas",
  daily_task_goal: "Objetivo diario de tareas",
  max_important_tasks: "Máximo de tareas importantes",
  preferred_task_moment: "Mejor momento para tareas",
  work_minutes_per_day: "Jornada laboral diaria",
};

const placeholders: Record<SettingKey, string> = {
  monthly_income: "Ej: 1500",
  payday: "Ej: 1",
  current_available_money: "Ej: 5200",
  day_start_time: "Ej: 08:00",
  day_end_time: "Ej: 20:00",
  default_task_duration: "Ej: 30",
  task_reminder_minutes: "Ej: 60",
  daily_task_goal: "Ej: 5",
  max_important_tasks: "Ej: 3",
  preferred_task_moment: "Ej: por la mañana",
  work_minutes_per_day: "Ej: 480",
};

const moneyFields: SettingKey[] = [
  "monthly_income",
  "current_available_money",
];

const numericFields: SettingKey[] = [
  "monthly_income",
  "payday",
  "current_available_money",
  "default_task_duration",
  "task_reminder_minutes",
  "daily_task_goal",
  "max_important_tasks",
  "work_minutes_per_day",
];

const formatMoney = (amount: number) => {
  const hasDecimals = amount % 1 !== 0;

  return `${Math.max(amount, 0).toLocaleString("es-ES", {
    minimumFractionDigits: hasDecimals ? 2 : 0,
    maximumFractionDigits: 2,
  })} €`;
};

const cleanNumber = (value: string) => {
  const cleaned = value.replace(/[^\d.,-]/g, "");

  if (!cleaned) return 0;

  if (cleaned.includes(",")) {
    return Number(cleaned.replace(/\./g, "").replace(",", "."));
  }

  return Number(cleaned);
};

const formatMinutes = (minutes: number) => {
  if (!minutes || minutes <= 0) return "0 min";

  const hours = Math.floor(minutes / 60);
  const restMinutes = minutes % 60;

  if (hours === 0) return `${restMinutes} min`;
  if (restMinutes === 0) return `${hours} h`;

  return `${hours} h ${restMinutes} min`;
};

export default function SettingsScreen() {
  const [settings, setSettings] = useState<UserSettings | null>(null);
  const [loading, setLoading] = useState(true);

  const [sheetOpen, setSheetOpen] = useState(false);
  const [activeKey, setActiveKey] = useState<SettingKey | null>(null);
  const [inputValue, setInputValue] = useState("");

  const getSettings = async () => {
    setLoading(true);

    const { data, error } = await supabase
      .from("user_settings")
      .select("*")
      .order("created_at", { ascending: true })
      .limit(1);

    if (error) {
      console.log("❌ ERROR CARGANDO SETTINGS:", error.message);
      setLoading(false);
      return;
    }

    if (!data || data.length === 0) {
      const { data: newSettings, error: insertError } = await supabase
        .from("user_settings")
        .insert([
          {
            monthly_income: 1500,
            payday: 1,
            current_available_money: 5200,
            day_start_time: "08:00",
            day_end_time: "20:00",
            default_task_duration: 30,
            task_reminder_minutes: 60,
            daily_task_goal: 5,
            max_important_tasks: 3,
            preferred_task_moment: "por la mañana",
            work_minutes_per_day: 480,
          },
        ])
        .select()
        .single();

      if (insertError) {
        console.log("❌ ERROR CREANDO SETTINGS:", insertError.message);
        setLoading(false);
        return;
      }

      setSettings(newSettings as UserSettings);
      setLoading(false);
      return;
    }

    setSettings(data[0] as UserSettings);
    setLoading(false);
  };

  useEffect(() => {
    getSettings();
  }, []);

  const formatValue = (key: SettingKey, value: string | number) => {
    if (moneyFields.includes(key)) {
      return formatMoney(Number(value));
    }

    if (key === "payday") {
      return `${value} de cada mes`;
    }

    if (key === "default_task_duration") {
      return `${value} min por tarea`;
    }

    if (key === "task_reminder_minutes") {
      const numericValue = Number(value);

      if (numericValue === 60) return "1 hora antes";
      if (numericValue > 60) return `${numericValue / 60} horas antes`;

      return `${value} min antes`;
    }

    if (key === "daily_task_goal") {
      return `${value} tareas al día`;
    }

    if (key === "max_important_tasks") {
      return `${value} importantes al día`;
    }

    if (key === "work_minutes_per_day") {
      return formatMinutes(Number(value));
    }

    return String(value);
  };

  const openEditSheet = (key: SettingKey) => {
    if (!settings) return;

    setActiveKey(key);
    setInputValue(String(settings[key]));
    setSheetOpen(true);
  };

  const closeSheet = () => {
    setSheetOpen(false);
    setActiveKey(null);
    setInputValue("");
  };

  const saveSetting = async () => {
    if (!settings || !activeKey) return;

    let finalValue: string | number = inputValue.trim();

    if (numericFields.includes(activeKey)) {
      finalValue = cleanNumber(inputValue);

      if (Number.isNaN(finalValue)) {
        console.log("❌ Valor inválido");
        return;
      }
    }

    const { error } = await supabase
      .from("user_settings")
      .update({ [activeKey]: finalValue })
      .eq("id", settings.id);

    if (error) {
      console.log("❌ ERROR GUARDANDO SETTING:", error.message);
      return;
    }

    await getSettings();
    closeSheet();
  };

  const SettingItem = ({ itemKey }: { itemKey: SettingKey }) => {
    if (!settings) return null;

    return (
      <Pressable
        onPress={() => openEditSheet(itemKey)}
        style={styles.settingItem}
      >
        <View style={{ flex: 1 }}>
          <Text style={styles.settingTitle}>{labels[itemKey]}</Text>
          <Text style={styles.settingValue}>
            {formatValue(itemKey, settings[itemKey])}
          </Text>
        </View>

        <Text style={styles.chevron}>›</Text>
      </Pressable>
    );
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
        <Text style={styles.screenTitle}>Configuración</Text>

        <Text style={styles.description}>
          Ajusta CLARO a tu ritmo real: dinero, tareas, tiempos y recordatorios
          para organizarte sin agobios.
        </Text>

        {loading ? (
          <ActivityIndicator />
        ) : (
          <>
            <View style={styles.card}>
              <View style={styles.sectionHeader}>
                <View style={styles.iconBox}>
                  <Text style={styles.iconText}>▣</Text>
                </View>

                <View>
                  <Text style={styles.sectionTitle}>Ajustes de dinero</Text>
                  <Text style={styles.sectionSubtitle}>
                    Para calcular tu margen diario con más claridad
                  </Text>
                </View>
              </View>

              <SettingItem itemKey="monthly_income" />
              <SettingItem itemKey="payday" />
              <SettingItem itemKey="current_available_money" />
            </View>

            <View style={{ height: SPACING.lg }} />

            <View style={styles.card}>
              <View style={styles.sectionHeader}>
                <View style={styles.iconBox}>
                  <Text style={styles.iconText}>✓</Text>
                </View>

                <View>
                  <Text style={styles.sectionTitle}>Ajustes de tareas</Text>
                  <Text style={styles.sectionSubtitle}>
                    Para adaptar tus tareas a tu energía y tiempo disponible
                  </Text>
                </View>
              </View>

              <SettingItem itemKey="day_start_time" />
              <SettingItem itemKey="day_end_time" />
              <SettingItem itemKey="work_minutes_per_day" />
              <SettingItem itemKey="default_task_duration" />
              <SettingItem itemKey="task_reminder_minutes" />
              <SettingItem itemKey="daily_task_goal" />
              <SettingItem itemKey="max_important_tasks" />
              <SettingItem itemKey="preferred_task_moment" />
            </View>

            <Pressable style={{ marginTop: 32, alignItems: "center" }}>
              <Text style={styles.helpText}>Centro de ayuda</Text>
            </Pressable>
          </>
        )}
      </ScrollView>

      <BottomSheet visible={sheetOpen} onClose={closeSheet}>
        <Text style={styles.sheetTitle}>
          {activeKey ? labels[activeKey] : "Editar ajuste"}
        </Text>

        <Input
          label="Valor"
          value={inputValue}
          onChangeText={setInputValue}
          placeholder={activeKey ? placeholders[activeKey] : "Introduce un valor"}
        />

        <View style={{ height: SPACING.lg }} />

        <Button label="Guardar" onPress={saveSetting} />
      </BottomSheet>
    </>
  );
}

const styles = {
  screenTitle: {
    fontSize: 16,
    fontWeight: "700" as const,
    color: COLORS.textPrimary,
    textAlign: "center" as const,
    marginBottom: SPACING.lg,
  },
  description: {
    fontSize: 13,
    color: COLORS.textSecondary,
    lineHeight: 20,
    marginBottom: SPACING.lg,
  },
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: RADIUS.lg,
    overflow: "hidden" as const,
    borderWidth: 1,
    borderColor: "#EAEAEA",
  },
  sectionHeader: {
    flexDirection: "row" as const,
    alignItems: "center" as const,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.md,
    backgroundColor: "#FFFFFF",
  },
  iconBox: {
    width: 28,
    height: 28,
    borderRadius: 8,
    backgroundColor: "#E8F7F5",
    alignItems: "center" as const,
    justifyContent: "center" as const,
    marginRight: 10,
  },
  iconText: {
    color: COLORS.primary,
    fontSize: 15,
    fontWeight: "700" as const,
  },
  sectionTitle: {
    fontSize: 15,
    fontWeight: "700" as const,
    color: COLORS.textPrimary,
  },
  sectionSubtitle: {
    fontSize: 12,
    color: COLORS.textSecondary,
    marginTop: 2,
  },
  settingItem: {
    paddingHorizontal: SPACING.md,
    paddingVertical: 13,
    borderTopWidth: 1,
    borderTopColor: "#EAEAEA",
    backgroundColor: "#FFFFFF",
    flexDirection: "row" as const,
    justifyContent: "space-between" as const,
    alignItems: "center" as const,
  },
  settingTitle: {
    fontSize: 15,
    color: COLORS.textPrimary,
    marginBottom: 2,
  },
  settingValue: {
    fontSize: 12,
    color: "#9CA3AF",
  },
  chevron: {
    fontSize: 18,
    color: COLORS.textSecondary,
    marginLeft: SPACING.md,
  },
  helpText: {
    color: COLORS.primary,
    fontSize: 14,
    fontWeight: "600" as const,
  },
  sheetTitle: {
    fontSize: 20,
    fontWeight: "700" as const,
    color: COLORS.textPrimary,
    textAlign: "center" as const,
    marginBottom: SPACING.lg,
  },
};