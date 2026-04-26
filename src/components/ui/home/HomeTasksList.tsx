import { Text, View } from "react-native";
import { COLORS } from "../../../theme/colors";
import { RADIUS } from "../../../theme/radius";
import { SPACING } from "../../../theme/spacing";
import { TaskItem } from "../tasks/TaskItem";

export function HomeTasksList() {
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
          backgroundColor: "#FFFFFF",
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
          Tareas imprescindibles para hoy
        </Text>

        <Text
          style={{
            fontSize: 13,
            color: COLORS.textSecondary,
          }}
        >
          Aún tienes tiempo para completarlas
        </Text>
      </View>

      <TaskItem
        title="Reunión"
        category="Trabajo"
        timeRange="10:00 – 11:00"
        duration="1h"
        checked
      />

      <TaskItem
        title="Llamar al veterinario"
        category="Mascota"
        timeRange="17:20 – 17:35"
        duration="15 min"
        checked
      />

      <TaskItem
        title="Biblioteca"
        category="Estudio"
        timeRange="18:00 – 19:30"
        duration="1h 30min"
        checked
      />

      <TaskItem
        title="Revisar email"
        category="Trabajo"
        timeRange="20:00 – 20:30"
        duration="30 min"
        checked
      />
    </View>
  );
}