import { createClient } from "@supabase/supabase-js";
import React, { useCallback, useEffect, useMemo, useState } from "react";
import { ScrollView, View } from "react-native";
import { AddTaskSheet } from "../../src/components/ui/sheets/AddTaskSheet";
import { TasksTabsSection } from "../../src/components/ui/tasks/TasksTabsSection";
import { TasksSummaryCard } from "../../src/components/ui/TasksSummaryCard";
import { COLORS } from "../../src/theme/colors";
import { SPACING } from "../../src/theme/spacing";

const supabaseUrl = process.env.EXPO_PUBLIC_SUPABASE_URL!;
const supabaseKey = process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY!;
const supabase = createClient(supabaseUrl, supabaseKey);

type RawTask = {
  id: string;
  title?: string | null;
  completed?: boolean | null;
  task_date?: string | null;
  task_time?: string | null;
  duration?: number | null;
  note?: string | null;
  is_important?: boolean | null;
};

type Task = {
  id: string;
  title: string;
  completed: boolean;
  task_date: string | null;
  task_time: string | null;
  duration: number | null;
  duration_minutes: number | null;
  note: string | null;
  is_important: boolean;
};

type UserSettings = {
  day_end_time: string;
  default_task_duration: number;
  daily_task_goal: number;
  max_important_tasks: number;
  preferred_task_moment: string;
  work_minutes_per_day: number;
};

const defaultSettings: UserSettings = {
  day_end_time: "23:30",
  default_task_duration: 30,
  daily_task_goal: 5,
  max_important_tasks: 3,
  preferred_task_moment: "por la mañana",
  work_minutes_per_day: 480,
};

const getTodayString = () => {
  const today = new Date();
  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, "0");
  const day = String(today.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
};

const safeNumber = (value: unknown, fallback: number) => {
  const numberValue = Number(value);
  return Number.isFinite(numberValue) && numberValue > 0
    ? numberValue
    : fallback;
};

const normalizeTask = (task: RawTask): Task => {
  const duration = Number.isFinite(Number(task.duration))
    ? Number(task.duration)
    : null;

  return {
    id: task.id,
    title: task.title ?? "Tarea sin título",
    completed: Boolean(task.completed),
    task_date: task.task_date ?? null,
    task_time: task.task_time ?? null,
    duration,
    duration_minutes: duration,
    note: task.note ?? null,
    is_important: Boolean(task.is_important),
  };
};

export default function TasksScreen() {
  const [isAddTaskSheetOpen, setIsAddTaskSheetOpen] = useState(false);
  const [refreshKey, setRefreshKey] = useState(0);

  const [tasks, setTasks] = useState<Task[]>([]);
  const [settings, setSettings] = useState<UserSettings>(defaultSettings);
  const [loadingTasks, setLoadingTasks] = useState(true);

  const todayString = getTodayString();

  const todayTasks = useMemo(
    () => tasks.filter((task) => task.task_date === todayString),
    [tasks, todayString]
  );

  const refreshTasks = useCallback(async () => {
    setLoadingTasks(true);

    const { data, error } = await supabase
      .from("tasks")
      .select(
        "id, title, completed, task_date, task_time, duration, note, is_important, created_at"
      )
      .order("task_date", { ascending: true, nullsFirst: false })
      .order("task_time", { ascending: true, nullsFirst: false })
      .order("created_at", { ascending: false });

    if (error) {
      console.log("❌ ERROR CARGANDO TAREAS:", error.message);
      setTasks([]);
      setLoadingTasks(false);
      return;
    }

    setTasks(((data || []) as RawTask[]).map(normalizeTask));
    setLoadingTasks(false);
  }, []);

  const refreshSettings = useCallback(async () => {
    const { data, error } = await supabase
      .from("user_settings")
      .select(
        "day_end_time, default_task_duration, daily_task_goal, max_important_tasks, preferred_task_moment, work_minutes_per_day"
      )
      .order("created_at", { ascending: true })
      .limit(1)
      .maybeSingle();

    if (error || !data) {
      setSettings(defaultSettings);
      return;
    }

    setSettings({
      day_end_time: data.day_end_time ?? defaultSettings.day_end_time,
      default_task_duration: safeNumber(
        data.default_task_duration,
        defaultSettings.default_task_duration
      ),
      daily_task_goal: safeNumber(
        data.daily_task_goal,
        defaultSettings.daily_task_goal
      ),
      max_important_tasks: safeNumber(
        data.max_important_tasks,
        defaultSettings.max_important_tasks
      ),
      preferred_task_moment:
        data.preferred_task_moment ?? defaultSettings.preferred_task_moment,
      work_minutes_per_day: safeNumber(
        data.work_minutes_per_day,
        defaultSettings.work_minutes_per_day
      ),
    });
  }, []);

  const refreshAll = useCallback(async () => {
    await Promise.all([refreshTasks(), refreshSettings()]);
  }, [refreshTasks, refreshSettings]);

  const triggerRefresh = useCallback(() => {
    setRefreshKey((prev) => prev + 1);
  }, []);

  useEffect(() => {
    refreshAll();
  }, [refreshAll, refreshKey]);

  const toggleTask = async (task: Task) => {
    const nextCompletedValue = !task.completed;

    setTasks((currentTasks) =>
      currentTasks.map((currentTask) =>
        currentTask.id === task.id
          ? { ...currentTask, completed: nextCompletedValue }
          : currentTask
      )
    );

    const { error } = await supabase
      .from("tasks")
      .update({ completed: nextCompletedValue })
      .eq("id", task.id);

    if (error) {
      console.log("❌ ERROR ACTUALIZANDO TAREA:", error.message);
      triggerRefresh();
    }
  };

  const openAddTaskSheet = () => {
    setIsAddTaskSheetOpen(true);
  };

  const closeAddTaskSheet = () => {
    setIsAddTaskSheetOpen(false);
    triggerRefresh();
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
          <TasksSummaryCard
            tasks={todayTasks}
            dayEndTime={settings.day_end_time}
            defaultTaskDuration={settings.default_task_duration}
            dailyTaskGoal={settings.daily_task_goal}
            maxImportantTasks={settings.max_important_tasks}
            preferredTaskMoment={settings.preferred_task_moment}
            workMinutesPerDay={settings.work_minutes_per_day}
            onFabPress={openAddTaskSheet}
          />
        </View>

        <TasksTabsSection
          tasks={tasks}
          loading={loadingTasks}
          onToggleTask={toggleTask}
          onTasksChange={triggerRefresh}
        />
      </ScrollView>

      <AddTaskSheet visible={isAddTaskSheetOpen} onClose={closeAddTaskSheet} />
    </>
  );
}