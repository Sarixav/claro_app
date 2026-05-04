import { createClient } from "@supabase/supabase-js";
import React, { useEffect, useState } from "react";
import { Alert, Pressable, Text, View } from "react-native";
import { COLORS } from "../../../theme/colors";
import { SPACING } from "../../../theme/spacing";
import { Button } from "../Button";
import { Input } from "../Input";
import { BottomSheet } from "./BottomSheet";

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
  note: string | null;
  is_important: boolean;
};

type EditTaskSheetProps = {
  visible: boolean;
  onClose: () => void;
  task: Task | null;
  onRefresh: () => void;
};

function SmallInput({ label, value }: { label: string; value: string }) {
  return (
    <View style={{ flex: 1 }}>
      <Text
        style={{
          fontSize: 14,
          color: COLORS.primary,
          marginBottom: 6,
          fontWeight: "500",
        }}
      >
        {label}
      </Text>

      <Text
        style={{
          fontSize: 16,
          color: COLORS.textPrimary,
          marginBottom: 8,
        }}
      >
        {value || "-"}
      </Text>

      <View
        style={{
          height: 2,
          backgroundColor: COLORS.primary,
          borderRadius: 2,
        }}
      />
    </View>
  );
}

export function EditTaskSheet({
  visible,
  onClose,
  task,
  onRefresh,
}: EditTaskSheetProps) {
  const [taskName, setTaskName] = useState("");
  const [note, setNote] = useState("");
  const [isEssential, setIsEssential] = useState(false);

  useEffect(() => {
    if (task) {
      setTaskName(task.title);
      setNote(task.note || "");
      setIsEssential(task.is_important);
    }
  }, [task]);

  const formatDateForUser = (date: string | null) => {
    if (!date) return "-";

    const [year, month, day] = date.split("-");
    return `${day} / ${month} / ${year}`;
  };

  const formatDurationForUser = (minutes: number | null) => {
    if (!minutes) return "-";

    if (minutes < 60) return `${minutes} min`;

    const hours = Math.floor(minutes / 60);
    const restMinutes = minutes % 60;

    if (restMinutes === 0) return `${hours}h`;

    return `${hours}h ${restMinutes}min`;
  };

  const handleSave = async () => {
    if (!task) return;

    if (!taskName.trim()) {
      console.log("Falta el nombre de la tarea");
      return;
    }

    const { error } = await supabase
      .from("tasks")
      .update({
        title: taskName.trim(),
        note: note.trim() || null,
        is_important: isEssential,
      })
      .eq("id", task.id);

    if (error) {
      console.log("❌ ERROR ACTUALIZANDO TAREA:", error.message);
      return;
    }

    console.log("✅ TAREA ACTUALIZADA");

    onRefresh();
    onClose();
  };

  const handleDelete = () => {
    if (!task) return;

    Alert.alert(
      "Eliminar tarea",
      "¿Seguro que quieres eliminar esta tarea?",
      [
        {
          text: "Cancelar",
          style: "cancel",
        },
        {
          text: "Eliminar",
          style: "destructive",
          onPress: async () => {
            const { error } = await supabase
              .from("tasks")
              .delete()
              .eq("id", task.id);

            if (error) {
              console.log("❌ ERROR ELIMINANDO TAREA:", error.message);
              return;
            }

            console.log("🗑️ TAREA ELIMINADA");

            onRefresh();
            onClose();
          },
        },
      ]
    );
  };

  return (
    <BottomSheet visible={visible} onClose={onClose}>
      <Text
        style={{
          fontSize: 28,
          fontWeight: "600",
          color: COLORS.textPrimary,
          textAlign: "center",
          marginBottom: SPACING.lg,
        }}
      >
        Editar tarea
      </Text>

      <Input
        label="Nombre de la tarea"
        value={taskName}
        onChangeText={setTaskName}
        placeholder="Nombre"
      />

      <View
        style={{
          flexDirection: "row",
          gap: SPACING.md,
          marginBottom: SPACING.md,
        }}
      >
        <SmallInput label="Fecha" value={formatDateForUser(task?.task_date || null)} />
        <SmallInput label="Hora" value={task?.task_time || "-"} />
        <SmallInput
          label="Duración"
          value={formatDurationForUser(task?.duration || null)}
        />
      </View>

      <Input
        label="Nota"
        value={note}
        onChangeText={setNote}
        placeholder="Añade una nota"
      />

      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "space-between",
          marginTop: SPACING.md,
          marginBottom: SPACING.lg,
        }}
      >
        <Text
          style={{
            fontSize: 16,
            color: COLORS.textPrimary,
          }}
        >
          ¿Es una tarea imprescindible?
        </Text>

        <Pressable
          onPress={() => setIsEssential(!isEssential)}
          style={{
            width: 46,
            height: 28,
            borderRadius: 999,
            backgroundColor: isEssential ? COLORS.primary : "#D9D9D9",
            justifyContent: "center",
            paddingHorizontal: 3,
          }}
        >
          <View
            style={{
              width: 22,
              height: 22,
              borderRadius: 999,
              backgroundColor: "#FFFFFF",
              alignSelf: isEssential ? "flex-end" : "flex-start",
            }}
          />
        </Pressable>
      </View>

      <Button label="Guardar" onPress={handleSave} />

      <Pressable
        onPress={handleDelete}
        style={{ marginTop: SPACING.md, alignItems: "center" }}
      >
        <Text
          style={{
            color: "#C94A4A",
            fontSize: 15,
            fontWeight: "500",
          }}
        >
          Eliminar tarea
        </Text>
      </Pressable>
    </BottomSheet>
  );
}