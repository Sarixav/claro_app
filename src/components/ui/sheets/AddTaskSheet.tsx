import DateTimePicker from "@react-native-community/datetimepicker";
import { createClient } from "@supabase/supabase-js";
import React, { useState } from "react";
import { Platform, Pressable, Switch, Text, View } from "react-native";
import { Button } from "../Button";
import { Input } from "../Input";
import { BottomSheet } from "./BottomSheet";

const supabaseUrl = process.env.EXPO_PUBLIC_SUPABASE_URL!;
const supabaseKey = process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY!;
const supabase = createClient(supabaseUrl, supabaseKey);

type AddTaskSheetProps = {
  visible: boolean;
  onClose: () => void;
};

export function AddTaskSheet({ visible, onClose }: AddTaskSheetProps) {
  const [title, setTitle] = useState("");
  const [taskDate, setTaskDate] = useState<Date | null>(new Date());
  const [taskTime, setTaskTime] = useState<Date | null>(null);
  const [durationMinutes, setDurationMinutes] = useState<number | null>(30);
  const [note, setNote] = useState("");
  const [isImportant, setIsImportant] = useState(false);

  const [showDatePicker, setShowDatePicker] = useState(false);
  const [showTimePicker, setShowTimePicker] = useState(false);

  const durationOptions = [15, 30, 45, 60, 90, 120];

  const formatDateForSupabase = (date: Date) => {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
  };

  const formatDateForUser = (date: Date | null) => {
    if (!date) return "";
    return date.toLocaleDateString("es-ES");
  };

  const formatTimeForSupabase = (date: Date) => date.toTimeString().slice(0, 5);

  const formatTimeForUser = (date: Date | null) => {
    if (!date) return "";
    return date.toLocaleTimeString("es-ES", {
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const formatDurationForUser = (minutes: number | null) => {
    if (!minutes) return "Minutos";
    if (minutes < 60) return `${minutes} min`;

    const hours = Math.floor(minutes / 60);
    const restMinutes = minutes % 60;

    if (restMinutes === 0) return `${hours} h`;
    return `${hours} h ${restMinutes} min`;
  };

  const resetForm = () => {
    setTitle("");
    setTaskDate(new Date());
    setTaskTime(null);
    setDurationMinutes(30);
    setNote("");
    setIsImportant(false);
  };

  const handleDurationPress = () => {
    const currentIndex = durationOptions.indexOf(durationMinutes ?? 30);
    const nextIndex = (currentIndex + 1) % durationOptions.length;
    setDurationMinutes(durationOptions[nextIndex]);
  };

  const handleSaveTask = async () => {
    if (!title.trim()) return;

    const finalDate = taskDate ?? new Date();
    const finalDuration = durationMinutes ?? 30;

    const { data, error } = await supabase
      .from("tasks")
      .insert([
        {
          title: title.trim(),
          task_date: formatDateForSupabase(finalDate),
          task_time: taskTime ? formatTimeForSupabase(taskTime) : null,
duration: finalDuration,
          duration_minutes: finalDuration,
          note: note.trim() || null,
          is_important: isImportant,
          completed: false,
        },
      ])
      .select();

    if (error) {
      console.log("❌ ERROR AL GUARDAR TAREA:", error.message);
      return;
    }

    console.log("✅ TAREA GUARDADA:", data);

    resetForm();
    onClose();
  };

  return (
    <BottomSheet visible={visible} onClose={onClose}>
      <Text style={styles.title}>Añadir tarea</Text>

      <Input
        label="Nombre de la tarea"
        value={title}
        onChangeText={setTitle}
        placeholder="Ej: Hacer la compra"
      />

      <View style={{ height: 16 }} />

      <View style={styles.row}>
        <View style={{ flex: 1 }}>
          <Text style={styles.inputLabel}>Fecha</Text>
          <Pressable
            style={styles.fakeInput}
            onPress={() => setShowDatePicker(true)}
          >
            <Text style={taskDate ? styles.inputText : styles.placeholder}>
              {taskDate ? formatDateForUser(taskDate) : "Hoy"}
            </Text>
          </Pressable>
        </View>

        <View style={{ width: 8 }} />

        <View style={{ flex: 1 }}>
          <Text style={styles.inputLabel}>Hora</Text>
          <Pressable
            style={styles.fakeInput}
            onPress={() => setShowTimePicker(true)}
          >
            <Text style={taskTime ? styles.inputText : styles.placeholder}>
              {taskTime ? formatTimeForUser(taskTime) : "Hora"}
            </Text>
          </Pressable>
        </View>

        <View style={{ width: 8 }} />

        <View style={{ flex: 1 }}>
          <Text style={styles.inputLabel}>Duración</Text>
          <Pressable style={styles.fakeInput} onPress={handleDurationPress}>
            <Text style={durationMinutes ? styles.inputText : styles.placeholder}>
              {formatDurationForUser(durationMinutes)}
            </Text>
          </Pressable>
        </View>
      </View>

      {showDatePicker && (
        <DateTimePicker
          value={taskDate || new Date()}
          mode="date"
          display={Platform.OS === "ios" ? "spinner" : "default"}
          accentColor="#21A99B"
          themeVariant="light"
          onChange={(event, selectedDate) => {
            setShowDatePicker(false);
            if (selectedDate) setTaskDate(selectedDate);
          }}
        />
      )}

      {showTimePicker && (
        <DateTimePicker
          value={taskTime || new Date()}
          mode="time"
          is24Hour
          display={Platform.OS === "ios" ? "spinner" : "default"}
          accentColor="#21A99B"
          themeVariant="light"
          onChange={(event, selectedTime) => {
            setShowTimePicker(false);
            if (selectedTime) setTaskTime(selectedTime);
          }}
        />
      )}

      <View style={{ height: 16 }} />

      <Input
        label="Nota"
        value={note}
        onChangeText={setNote}
        placeholder="Añade una nota"
      />

      <View style={{ height: 24 }} />

      <View style={styles.switchRow}>
        <Text style={styles.switchText}>¿Es una tarea imprescindible?</Text>

        <Switch
          value={isImportant}
          onValueChange={setIsImportant}
          trackColor={{ false: "#D1D5DB", true: "#21A99B" }}
          thumbColor="#FFFFFF"
        />
      </View>

      <View style={{ height: 24 }} />

      <Button label="Guardar" onPress={handleSaveTask} />
    </BottomSheet>
  );
}

const styles = {
  title: {
    textAlign: "center" as const,
    fontSize: 16,
    fontWeight: "700" as const,
    color: "#222222",
    marginBottom: 24,
  },
  row: {
    flexDirection: "row" as const,
    alignItems: "flex-start" as const,
  },
  inputLabel: {
    fontSize: 12,
    color: "#21A99B",
    marginBottom: 8,
  },
  fakeInput: {
    height: 40,
    borderBottomWidth: 1,
    borderBottomColor: "#21A99B",
    justifyContent: "center" as const,
  },
  inputText: {
    fontSize: 14,
    color: "#222222",
  },
  placeholder: {
    fontSize: 14,
    color: "#999999",
  },
  switchRow: {
    flexDirection: "row" as const,
    alignItems: "center" as const,
    justifyContent: "space-between" as const,
  },
  switchText: {
    fontSize: 14,
    color: "#222222",
  },
};