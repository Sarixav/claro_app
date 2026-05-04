import { createClient } from "@supabase/supabase-js";
import { useFocusEffect } from "expo-router";
import React, { useCallback, useState } from "react";
import { ActivityIndicator, Text, View } from "react-native";
import { COLORS } from "../../../theme/colors";
import { RADIUS } from "../../../theme/radius";
import { SPACING } from "../../../theme/spacing";
import { TaskItem } from "../tasks/TaskItem";

const supabaseUrl = process.env.EXPO_PUBLIC_SUPABASE_URL!;
const supabaseKey = process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY!;

const supabase = createClient(supabaseUrl, supabaseKey);

type Task = {
  id: string;
  title: string;
  completed: boolean;
  task_date: string | null;
  task_time: string | null;
  duration: number | null;
  is_important: boolean;
};

export function HomeTasksList() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);

  const getTasks = async () => {
    setLoading(true);

    const { data, error } = await supabase
      .from("tasks")
      .select("id, title, completed, task_date, task_time, duration, is_important")
      .eq("is_important", true)
      .order("task_date", { ascending: true, nullsFirst: false })
      .order("task_time", { ascending: true, nullsFirst: false });

    if (error) {
      console.log("❌ ERROR CARGANDO TAREAS IMPRESCINDIBLES:", error.message);
      setLoading(false);
      return;
    }

    setTasks((data as Task[]) || []);
    setLoading(false);
  };

  useFocusEffect(
    useCallback(() => {
      getTasks();
    }, [])
  );

  const formatDateForUser = (date: string | null) => {
    if (!date) return "Sin fecha";

    const [year, month, day] = date.split("-");
    return `${day}/${month}/${year}`;
  };

  const formatDuration = (minutes: number | null) => {
    if (!minutes) return "";
    if (minutes < 60) return `${minutes} min`;

    const hours = Math.floor(minutes / 60);
    const restMinutes = minutes % 60;

    if (restMinutes === 0) return `${hours} h`;
    return `${hours} h ${restMinutes} min`;
  };

  const formatTimeRange = (taskTime: string | null, duration: number | null) => {
    if (!taskTime) return "Sin hora";
    if (!duration) return taskTime;

    const [hours, minutes] = taskTime.split(":").map(Number);

    const start = new Date();
    start.setHours(hours, minutes, 0, 0);

    const end = new Date(start);
    end.setMinutes(start.getMinutes() + duration);

    const endH = String(end.getHours()).padStart(2, "0");
    const endM = String(end.getMinutes()).padStart(2, "0");

    return `${taskTime} – ${endH}:${endM}`;
  };

  return (
    <View
      style={{
        backgroundColor: "#FFFFFF",
        borderRadius: RADIUS.lg,
        overflow: "hidden",
        borderWidth: 1,
        borderColor: "#EAEAEA",
      }}
    >
      <View
        style={{
          paddingHorizontal: SPACING.md,
          paddingTop: SPACING.md,
          paddingBottom: SPACING.sm,
        }}
      >
        <Text
          style={{
            fontSize: 16,
            fontWeight: "600",
            color: COLORS.textPrimary,
            marginBottom: 4,
          }}
        >
          Tareas imprescindibles
        </Text>

        <Text
          style={{
            fontSize: 13,
            color: COLORS.textSecondary,
          }}
        >
          Ordenadas por fecha próxima
        </Text>
      </View>

      {loading ? (
        <View style={{ padding: SPACING.md }}>
          <ActivityIndicator />
        </View>
      ) : tasks.length === 0 ? (
        <View style={{ padding: SPACING.md }}>
          <Text style={{ color: "#777" }}>
            No tienes tareas imprescindibles
          </Text>
        </View>
      ) : (
        tasks.map((task) => (
          <TaskItem
            key={task.id}
            title={task.title}
            category={`Imprescindible · ${formatDateForUser(task.task_date)}`}
            timeRange={formatTimeRange(task.task_time, task.duration)}
            duration={formatDuration(task.duration)}
            showCheck={false}
            checked={task.completed}
          />
        ))
      )}
    </View>
  );
}