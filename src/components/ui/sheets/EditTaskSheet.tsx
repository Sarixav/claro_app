import React, { useState } from "react";
import { Pressable, Text, View } from "react-native";
import { COLORS } from "../../../theme/colors";
import { SPACING } from "../../../theme/spacing";
import { Button } from "../Button";
import { Input } from "../Input";
import { BottomSheet } from "./BottomSheet";

type EditTaskSheetProps = {
  visible: boolean;
  onClose: () => void;
};

function SmallInput({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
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
        {value}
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
}: EditTaskSheetProps) {
  const [taskName, setTaskName] = useState("Reunión");
  const [note, setNote] = useState(
    "Reunión con el departamento de ventas"
  );
  const [isEssential, setIsEssential] = useState(false);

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
        <SmallInput label="Fecha" value="07 / 04 / 2026" />
        <SmallInput label="Hora" value="9:00" />
        <SmallInput label="Duración" value="1h" />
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

      <Button label="Guardar" onPress={() => {}} />

      <Pressable
        onPress={() => {}}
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