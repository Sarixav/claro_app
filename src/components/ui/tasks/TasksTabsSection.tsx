import { useState } from "react";
import { View } from "react-native";
import { RADIUS } from "../../../theme/radius";
import { SPACING } from "../../../theme/spacing";
import { Button } from "../Button";
import { TabSwitch } from "../TabSwitch";
import { TaskItem } from "./TaskItem";

export function TasksTabsSection() {
  const [activeTab, setActiveTab] = useState("Hoy");

  return (
    <View>
      <TabSwitch
        tabs={["Hoy", "Mañana", "Domingo"]}
        activeTab={activeTab}
        onChange={setActiveTab}
      />

      {activeTab === "Hoy" && (
        <>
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

          <Button label="Añadir tarea" onPress={() => {}} />
        </>
      )}

      {activeTab === "Mañana" && (
        <>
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
            <TaskItem
              title="Ir al dentista"
              category="Salud"
              timeRange="08:30 – 09:30"
              duration="1h"
              checked
            />
            <TaskItem
              title="Revisar email"
              category="Trabajo"
              timeRange="9:45 – 10:15"
              duration="30 min"
              checked
            />
            <TaskItem
              title="Oficina"
              category="Trabajo"
              timeRange="10:30 – 16:30"
              duration="6h"
              checked
            />
            <TaskItem
              title="Yoga"
              category="Entrenamiento"
              timeRange="18:15 – 19:00"
              duration="45 min"
              checked
            />
          </View>

          <Button label="Añadir tarea" onPress={() => {}} />
        </>
      )}

      {activeTab === "Domingo" && (
        <>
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
            <TaskItem
              title="Reunión"
              category="Trabajo"
              timeRange="9:30 – 10:30"
              duration="1h"
              checked
            />
            <TaskItem
              title="Oficina"
              category="Trabajo"
              timeRange="10:30 – 16:30"
              duration="6h"
              checked
            />
            <TaskItem
              title="Peluquería"
              category="Belleza"
              timeRange="17:40 – 18:55"
              duration="1h 15min"
              checked
            />
            <TaskItem
              title="Clase de spinning"
              category="Entrenamiento"
              timeRange="19:30 – 20:00"
              duration="30 min"
              checked
            />
          </View>

          <Button label="Añadir tarea" onPress={() => {}} />
        </>
      )}
    </View>
  );
}