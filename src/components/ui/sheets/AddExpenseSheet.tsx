import React, { useState } from "react";
import { View } from "react-native";
import { supabase } from "../../../lib/supabase";
import { SPACING } from "../../../theme/spacing";
import { Button } from "../Button";
import { Input } from "../Input";
import { TabSwitch } from "../TabSwitch";
import { BottomSheet } from "./BottomSheet";

type AddExpenseSheetProps = {
  visible: boolean;
  onClose: () => void;
};

export function AddExpenseSheet({
  visible,
  onClose,
}: AddExpenseSheetProps) {
  const [activeTab, setActiveTab] = useState("Añadir gasto");
  const [name, setName] = useState("");
  const [amount, setAmount] = useState("");

  const handleSave = async () => {
    console.log("CLICK GUARDAR"); // 👈 para comprobar que funciona

    if (!name.trim() || !amount.trim()) {
      console.log("Faltan datos");
      return;
    }

    // Limpia el formato del importe
    const cleanAmount = amount.replace("€", "").replace(",", ".").trim();
    const numericAmount = Number(cleanAmount);

    if (Number.isNaN(numericAmount)) {
      console.log("Importe inválido");
      return;
    }

    const { data, error } = await supabase
      .from("movements") // 👈 IMPORTANTE: esta tabla debe existir en Supabase
      .insert([
        {
          type: activeTab === "Añadir gasto" ? "expense" : "income",
          name: name.trim(),
          amount: numericAmount,
        },
      ])
      .select();

    if (error) {
      console.log("❌ ERROR AL GUARDAR:", error.message);
      return;
    }

    console.log("✅ GUARDADO:", data);

    setName("");
    setAmount("");
    onClose();
  };

  return (
    <BottomSheet visible={visible} onClose={onClose}>
      <TabSwitch
        tabs={["Añadir gasto", "Añadir ingreso"]}
        activeTab={activeTab}
        onChange={setActiveTab}
      />

      <View style={{ height: SPACING.lg }} />

      <Input
        label={
          activeTab === "Añadir gasto"
            ? "Nombre del gasto"
            : "Nombre del ingreso"
        }
        value={name}
        onChangeText={setName}
        placeholder={
          activeTab === "Añadir gasto"
            ? "Ej: Peluquería"
            : "Ej: Bizum recibido"
        }
      />

      <Input
        label={
          activeTab === "Añadir gasto"
            ? "Importe del gasto"
            : "Importe del ingreso"
        }
        value={amount}
        onChangeText={setAmount}
        placeholder="0 €"
      />

      <View style={{ height: SPACING.md }} />

      <Button
        label={activeTab === "Añadir gasto" ? "Añadir" : "Guardar"}
        onPress={handleSave} // 👈 ESTO YA ESTÁ BIEN
      />
    </BottomSheet>
  );
}