import React, { useState } from "react";
import { ActivityIndicator, Text, View } from "react-native";
import { RADIUS } from "../../../theme/radius";
import { SPACING } from "../../../theme/spacing";
import { EditTaskSheet } from "../sheets/EditTaskSheet";
import { TabSwitch } from "../TabSwitch";
import { TaskItem } from "./TaskItem";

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

type TasksTabsSectionProps = {
  tasks: Task[];
  loading?: boolean;
  onToggleTask: (task: Task) => void | Promise<void>;
  onTasksChange?: () => void;
};

export function TasksTabsSection({
  tasks,
  loading = false,
  onToggleTask,
  onTasksChange,
}: TasksTabsSectionProps) {
  const [activeTab, setActiveTab] = useState("Hoy");
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);
  const [isEditTaskSheetOpen, setIsEditTaskSheetOpen] = useState(false);

  const safeTasks = Array.isArray(tasks) ? tasks : [];

  const formatDateForCompare = (date: Date) => {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
  };

  const today = new Date();

  const tomorrow = new Date(today);
  tomorrow.setDate(today.getDate() + 1);

  const todayString = formatDateForCompare(today);
  const tomorrowString = formatDateForCompare(tomorrow);

  const filteredTasks = safeTasks.filter((task) => {
    if (activeTab === "Hoy") return task.task_date === todayString;
    if (activeTab === "Mañana") return task.task_date === tomorrowString;

    return task.task_date !== todayString && task.task_date !== tomorrowString;
  });

  const groupedTasksByDate = filteredTasks.reduce<Record<string, Task[]>>(
    (groups, task) => {
      const dateKey = task.task_date || "sin_fecha";

      if (!groups[dateKey]) {
        groups[dateKey] = [];
      }

      groups[dateKey].push(task);

      return groups;
    },
    {}
  );

  const sortedDateKeys = Object.keys(groupedTasksByDate).sort((a, b) => {
    if (a === "sin_fecha") return 1;
    if (b === "sin_fecha") return -1;

    return a.localeCompare(b);
  });

  const formatDateTitle = (date: string | null) => {
    if (!date || date === "sin_fecha") return "Sin fecha";

    const [year, month, day] = date.split("-");
    const localDate = new Date(Number(year), Number(month) - 1, Number(day));

    return localDate.toLocaleDateString("es-ES", {
      day: "numeric",
      month: "long",
    });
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

    const startDate = new Date();
    startDate.setHours(hours || 0, minutes || 0, 0, 0);

    const endDate = new Date(startDate);
    endDate.setMinutes(startDate.getMinutes() + duration);

    const endHours = String(endDate.getHours()).padStart(2, "0");
    const endMinutes = String(endDate.getMinutes()).padStart(2, "0");

    return `${taskTime} – ${endHours}:${endMinutes}`;
  };

  const openEditTaskSheet = (task: Task) => {
    setSelectedTask(task);
    setIsEditTaskSheetOpen(true);
  };

  const closeEditTaskSheet = () => {
    setIsEditTaskSheetOpen(false);
    setSelectedTask(null);
  };

  const refreshAfterEdit = () => {
    onTasksChange?.();
    closeEditTaskSheet();
  };

  const renderTask = (task: Task) => (
    <TaskItem
      key={task.id}
      title={task.title}
      category={task.is_important ? "Imprescindible" : "Tarea"}
      timeRange={formatTimeRange(task.task_time, task.duration)}
      duration={formatDuration(task.duration)}
      checked={task.completed}
      onPress={() => openEditTaskSheet(task)}
      onToggle={() => onToggleTask(task)}
    />
  );

  return (
    <View>
      <TabSwitch
        tabs={["Hoy", "Mañana", "Otros"]}
        activeTab={activeTab}
        onChange={setActiveTab}
      />

      <View
        style={{
          backgroundColor: "#FFFFFF",
          borderRadius: RADIUS.lg,
          overflow: "hidden",
          borderWidth: 1,
          borderColor: "#EAEAEA",
          marginBottom: SPACING.lg,
        }}
      >
        {loading ? (
          <View style={{ padding: SPACING.md }}>
            <ActivityIndicator />
          </View>
        ) : filteredTasks.length === 0 ? (
          <View style={{ padding: SPACING.md }}>
            <Text style={{ color: "#777777" }}>
              Aún no hay tareas para este día.
            </Text>
          </View>
        ) : activeTab === "Otros" ? (
          sortedDateKeys.map((dateKey) => (
            <View key={dateKey}>
              <Text
                style={{
                  paddingHorizontal: SPACING.md,
                  paddingTop: SPACING.md,
                  paddingBottom: SPACING.sm,
                  fontSize: 14,
                  fontWeight: "600",
                  color: "#666666",
                  backgroundColor: "#FAFAFA",
                }}
              >
                {formatDateTitle(dateKey)}
              </Text>

              {groupedTasksByDate[dateKey].map(renderTask)}
            </View>
          ))
        ) : (
          filteredTasks.map(renderTask)
        )}
      </View>

      <EditTaskSheet
        visible={isEditTaskSheetOpen}
        onClose={closeEditTaskSheet}
        task={selectedTask}
        onRefresh={refreshAfterEdit}
      />
    </View>
  );
}