import { createClient } from "@supabase/supabase-js";
import * as ImagePicker from "expo-image-picker";
import React, { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Image,
  Pressable,
  Switch,
  Text,
  View,
} from "react-native";
import { COLORS } from "../../../theme/colors";
import { RADIUS } from "../../../theme/radius";
import { SPACING } from "../../../theme/spacing";
import { Button } from "../Button";
import { Input } from "../Input";
import { BottomSheet } from "../sheets/BottomSheet";
import { TabSwitch } from "../TabSwitch";
import { FixedExpenseItem } from "./FixedExpenseItem";
import { SavingsGoalItem } from "./SavingsGoalItem";
import { UnexpectedExpenseItem } from "./UnexpectedExpenseItem";

const supabaseUrl = process.env.EXPO_PUBLIC_SUPABASE_URL!;
const supabaseKey = process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY!;
const supabase = createClient(supabaseUrl, supabaseKey);

type MoneyTabsSectionProps = {
  onChange?: () => void;
};

type FixedExpense = {
  id: string;
  title: string;
  category: string | null;
  amount: number;
  checked: boolean;
};

type UnexpectedExpense = {
  id: string;
  title: string;
  amount: number;
};

type SavingGoal = {
  id: string;
  title: string;
  saved_amount: number;
  target_amount: number;
  image_url: string | null;
  is_general: boolean;
};

type EditingType = "fixed" | "unexpected" | "saving" | null;

export function MoneyTabsSection({ onChange }: MoneyTabsSectionProps) {
  const [activeTab, setActiveTab] = useState("Gastos fijos");
  const [loading, setLoading] = useState(true);

  const [fixedExpenses, setFixedExpenses] = useState<FixedExpense[]>([]);
  const [unexpectedExpenses, setUnexpectedExpenses] = useState<UnexpectedExpense[]>([]);
  const [savings, setSavings] = useState<SavingGoal[]>([]);

  const [isSheetOpen, setIsSheetOpen] = useState(false);
  const [editingType, setEditingType] = useState<EditingType>(null);
  const [editingId, setEditingId] = useState<string | null>(null);

  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("");
  const [amount, setAmount] = useState("");
  const [savedAmount, setSavedAmount] = useState("");
  const [targetAmount, setTargetAmount] = useState("");
  const [imageUri, setImageUri] = useState<string | null>(null);
  const [existingImageUrl, setExistingImageUrl] = useState<string | null>(null);
  const [isGeneralSaving, setIsGeneralSaving] = useState(false);

  const cleanNumber = (value: string) =>
    Number(value.replace("€", "").replace(",", ".").trim());

  const formatMoney = (value: number) => `${value} €`;

  const getMoneyData = async () => {
    setLoading(true);

    const [fixedResult, unexpectedResult, savingsResult] = await Promise.all([
      supabase
        .from("fixed_expenses")
        .select("id, title, category, amount, checked")
        .order("created_at", { ascending: false }),

      supabase
        .from("unexpected_expenses")
        .select("id, title, amount")
        .order("created_at", { ascending: false }),

      supabase
        .from("savings_goals")
        .select("id, title, saved_amount, target_amount, image_url, is_general")
        .order("created_at", { ascending: false }),
    ]);

    if (fixedResult.error) {
      console.log("❌ ERROR GASTOS FIJOS:", fixedResult.error.message);
    }

    if (unexpectedResult.error) {
      console.log("❌ ERROR IMPREVISTOS:", unexpectedResult.error.message);
    }

    if (savingsResult.error) {
      console.log("❌ ERROR AHORROS:", savingsResult.error.message);
    }

    setFixedExpenses((fixedResult.data as FixedExpense[]) || []);
    setUnexpectedExpenses((unexpectedResult.data as UnexpectedExpense[]) || []);
    setSavings((savingsResult.data as SavingGoal[]) || []);

    setLoading(false);
  };

  useEffect(() => {
    getMoneyData();
  }, []);

  const openFixedSheet = (item?: FixedExpense) => {
    setEditingType("fixed");
    setEditingId(item?.id || null);
    setTitle(item?.title || "");
    setCategory(item?.category || "");
    setAmount(item ? String(item.amount) : "");
    setSavedAmount("");
    setTargetAmount("");
    setImageUri(null);
    setExistingImageUrl(null);
    setIsGeneralSaving(false);
    setIsSheetOpen(true);
  };

  const openUnexpectedSheet = (item?: UnexpectedExpense) => {
    setEditingType("unexpected");
    setEditingId(item?.id || null);
    setTitle(item?.title || "");
    setAmount(item ? String(item.amount) : "");
    setCategory("");
    setSavedAmount("");
    setTargetAmount("");
    setImageUri(null);
    setExistingImageUrl(null);
    setIsGeneralSaving(false);
    setIsSheetOpen(true);
  };

  const openSavingSheet = (item?: SavingGoal) => {
    setEditingType("saving");
    setEditingId(item?.id || null);
    setTitle(item?.title || "");
    setSavedAmount(item ? String(item.saved_amount) : "");
    setTargetAmount(item ? String(item.target_amount) : "");
    setExistingImageUrl(item?.image_url || null);
    setImageUri(null);
    setAmount("");
    setCategory("");
    setIsGeneralSaving(item?.is_general || false);
    setIsSheetOpen(true);
  };

  const closeSheet = () => {
    setIsSheetOpen(false);
    setEditingType(null);
    setEditingId(null);
    setTitle("");
    setCategory("");
    setAmount("");
    setSavedAmount("");
    setTargetAmount("");
    setImageUri(null);
    setExistingImageUrl(null);
    setIsGeneralSaving(false);
  };

  const pickImage = async () => {
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();

    if (!permission.granted) {
      console.log("Permiso necesario para acceder a la galería");
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      quality: 0.7,
    });

    if (!result.canceled) {
      setImageUri(result.assets[0].uri);
    }
  };

  const uploadImage = async () => {
    if (!imageUri) return existingImageUrl;

    try {
      const response = await fetch(imageUri);
      const arrayBuffer = await response.arrayBuffer();
      const fileName = `saving-${Date.now()}.jpg`;

      const { data: uploadData, error: uploadError } = await supabase.storage
        .from("savings-images")
        .upload(fileName, arrayBuffer, {
          contentType: "image/jpeg",
          upsert: true,
        });

      if (uploadError) {
        console.log("❌ ERROR SUBIENDO IMAGEN:", uploadError.message);
        return existingImageUrl;
      }

      const { data } = supabase.storage
        .from("savings-images")
        .getPublicUrl(uploadData.path);

      return data.publicUrl;
    } catch (error) {
      console.log("❌ ERROR GENERAL SUBIENDO IMAGEN:", error);
      return existingImageUrl;
    }
  };

  const handleSave = async () => {
    if (!editingType) return;

    if (!title.trim()) {
      console.log("Falta nombre");
      return;
    }

    if (editingType === "fixed") {
      const numericAmount = cleanNumber(amount);

      if (Number.isNaN(numericAmount)) {
        console.log("Importe inválido");
        return;
      }

      const payload = {
        title: title.trim(),
        category: category.trim() || null,
        amount: numericAmount,
        checked: true,
      };

      const { error } = editingId
        ? await supabase.from("fixed_expenses").update(payload).eq("id", editingId)
        : await supabase.from("fixed_expenses").insert([payload]);

      if (error) {
        console.log("❌ ERROR GUARDANDO GASTO FIJO:", error.message);
        return;
      }
    }

    if (editingType === "unexpected") {
      const numericAmount = cleanNumber(amount);

      if (Number.isNaN(numericAmount)) {
        console.log("Importe inválido");
        return;
      }

      const payload = {
        title: title.trim(),
        amount: numericAmount,
      };

      const { error } = editingId
        ? await supabase.from("unexpected_expenses").update(payload).eq("id", editingId)
        : await supabase.from("unexpected_expenses").insert([payload]);

      if (error) {
        console.log("❌ ERROR GUARDANDO IMPREVISTO:", error.message);
        return;
      }
    }

    if (editingType === "saving") {
      const numericSaved = cleanNumber(savedAmount);
      const numericTarget = cleanNumber(targetAmount);

      if (Number.isNaN(numericSaved) || Number.isNaN(numericTarget)) {
        console.log("Importe de ahorro inválido");
        return;
      }

      const finalImageUrl = await uploadImage();

      const payload = {
        title: title.trim(),
        saved_amount: numericSaved,
        target_amount: numericTarget,
        image_url: finalImageUrl,
        is_general: isGeneralSaving,
      };

      const { error } = editingId
        ? await supabase.from("savings_goals").update(payload).eq("id", editingId)
        : await supabase.from("savings_goals").insert([payload]);

      if (error) {
        console.log("❌ ERROR GUARDANDO AHORRO:", error.message);
        return;
      }
    }

    await getMoneyData();
onChange?.();
closeSheet();
  };

  const handleDelete = async () => {
    if (!editingId || !editingType) return;

    const table =
      editingType === "fixed"
        ? "fixed_expenses"
        : editingType === "unexpected"
        ? "unexpected_expenses"
        : "savings_goals";

    const { error } = await supabase.from(table).delete().eq("id", editingId);

    if (error) {
      console.log("❌ ERROR ELIMINANDO:", error.message);
      return;
    }

    await getMoneyData();
onChange?.();
closeSheet();
  };

  const toggleFixedExpense = async (item: FixedExpense) => {
  const { error } = await supabase
    .from("fixed_expenses")
    .update({ checked: !item.checked })
    .eq("id", item.id);

  if (error) {
    console.log("❌ ERROR TOGGLE GASTO FIJO:", error.message);
    return;
  }

  await getMoneyData();
  onChange?.();
};

  const totalSavings = savings.reduce((acc, item) => {
    if (!item.is_general) return acc;
    return acc + item.saved_amount;
  }, 0);

  return (
    <View>
      <TabSwitch
        tabs={["Gastos fijos", "Imprevistos", "Ahorros"]}
        activeTab={activeTab}
        onChange={setActiveTab}
      />

      {loading ? (
        <View style={{ padding: SPACING.md }}>
          <ActivityIndicator />
        </View>
      ) : (
        <>
          {activeTab === "Gastos fijos" && (
            <>
              <View style={styles.card}>
                <View style={styles.header}>
                  <Text style={styles.headerTitle}>
                    Todos tus gastos fijos controlados
                  </Text>
                  <Text style={styles.headerSubtitle}>
                    Al marcarlo, se calculará de nuevo tu dinero
                  </Text>
                </View>

                {fixedExpenses.length === 0 ? (
                  <Text style={styles.emptyText}>Aún no tienes gastos fijos.</Text>
                ) : (
                  fixedExpenses.map((item) => (
                    <FixedExpenseItem
                      key={item.id}
                      title={item.title}
                      category={item.category || "Sin categoría"}
                      amount={formatMoney(item.amount)}
                      checked={item.checked}
                      onPress={() => openFixedSheet(item)}
                      onToggle={() => toggleFixedExpense(item)}
                    />
                  ))
                )}
              </View>

              <Button label="Añadir gasto fijo" onPress={() => openFixedSheet()} />
            </>
          )}

          {activeTab === "Imprevistos" && (
            <>
              <View style={styles.card}>
                <View style={styles.header}>
                  <Text style={styles.headerTitle}>
                    Todos tus imprevistos cubiertos
                  </Text>
                  <Text style={styles.headerSubtitle}>
                    No tendrás nada de que preocuparte
                  </Text>
                </View>

                {unexpectedExpenses.length === 0 ? (
                  <Text style={styles.emptyText}>Aún no tienes imprevistos.</Text>
                ) : (
                  unexpectedExpenses.map((item) => (
                    <Pressable
                      key={item.id}
                      onPress={() => openUnexpectedSheet(item)}
                    >
                      <UnexpectedExpenseItem
                        title={item.title}
                        amount={formatMoney(item.amount)}
                      />
                    </Pressable>
                  ))
                )}
              </View>

              <Button
                label="Añadir imprevisto"
                onPress={() => openUnexpectedSheet()}
              />
            </>
          )}

          {activeTab === "Ahorros" && (
            <>
              <View style={styles.card}>
                <View style={styles.savingsHeader}>
                  <Text style={styles.headerTitle}>Ahorros generales</Text>
                  <Text style={styles.headerAmount}>{formatMoney(totalSavings)}</Text>
                </View>

                <View style={styles.savingsList}>
                  {savings.length === 0 ? (
                    <Text style={styles.emptyText}>Aún no tienes ahorros.</Text>
                  ) : (
                    savings.map((item) => {
                      const progress =
                        item.target_amount > 0
                          ? item.saved_amount / item.target_amount
                          : 0;

                      return (
                        <SavingsGoalItem
                          key={item.id}
                          title={item.title}
                          savedAmount={formatMoney(item.saved_amount)}
                          targetAmount={formatMoney(item.target_amount)}
                          progress={progress}
                          image={item.image_url ? { uri: item.image_url } : undefined}
                          onPress={() => openSavingSheet(item)}
                        />
                      );
                    })
                  )}
                </View>
              </View>

              <Button label="Añadir ahorro" onPress={() => openSavingSheet()} />
            </>
          )}
        </>
      )}

      <BottomSheet visible={isSheetOpen} onClose={closeSheet}>
        <Text style={styles.sheetTitle}>
          {editingId ? "Editar" : "Añadir"}{" "}
          {editingType === "fixed"
            ? "gasto fijo"
            : editingType === "unexpected"
            ? "imprevisto"
            : "ahorro"}
        </Text>

        <Input
          label={editingType === "saving" ? "Nombre del objetivo" : "Nombre"}
          value={title}
          onChangeText={setTitle}
          placeholder={editingType === "saving" ? "Ej: Viaje a París" : "Ej: Netflix"}
        />

        {editingType === "fixed" && (
          <>
            <View style={{ height: 16 }} />
            <Input
              label="Categoría"
              value={category}
              onChangeText={setCategory}
              placeholder="Ej: Suscripciones"
            />
          </>
        )}

        {(editingType === "fixed" || editingType === "unexpected") && (
          <>
            <View style={{ height: 16 }} />
            <Input
              label="Importe"
              value={amount}
              onChangeText={setAmount}
              placeholder="Ej: 80"
            />
          </>
        )}

        {editingType === "saving" && (
          <>
            <View style={{ height: 16 }} />

            <View style={{ flexDirection: "row", gap: SPACING.md }}>
              <View style={{ flex: 1 }}>
                <Input
                  label="Importe"
                  value={targetAmount}
                  onChangeText={setTargetAmount}
                  placeholder="Ej: 800"
                />
              </View>

              <View style={{ flex: 1 }}>
                <Input
                  label="Importe guardado"
                  value={savedAmount}
                  onChangeText={setSavedAmount}
                  placeholder="Ej: 500"
                />
              </View>
            </View>

            <View style={{ height: 20 }} />

            <View style={styles.imageRow}>
              <View style={{ flex: 1 }}>
                <Pressable onPress={pickImage} style={styles.imageButton}>
                  <Text style={styles.imageButtonText}>Seleccionar imagen</Text>
                </Pressable>

                <View style={styles.switchRow}>
                  <Text style={styles.switchText}>¿Es ahorro general?</Text>

                  <Switch
                    value={isGeneralSaving}
                    onValueChange={setIsGeneralSaving}
                    trackColor={{ false: "#D1D5DB", true: COLORS.primary }}
                    thumbColor="#FFFFFF"
                  />
                </View>
              </View>

              {(imageUri || existingImageUrl) && (
                <Image
                  source={{ uri: imageUri || existingImageUrl || "" }}
                  style={styles.previewImage}
                />
              )}
            </View>
          </>
        )}

        <View style={{ height: 24 }} />

        <Button label="Guardar" onPress={handleSave} />

        {editingId && (
          <Pressable onPress={handleDelete} style={styles.deleteButton}>
            <Text style={styles.deleteText}>
              Eliminar{" "}
              {editingType === "fixed"
                ? "gasto fijo"
                : editingType === "unexpected"
                ? "imprevisto"
                : "ahorro"}
            </Text>
          </Pressable>
        )}
      </BottomSheet>
    </View>
  );
}

const styles = {
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: RADIUS.lg,
    overflow: "hidden" as const,
    borderWidth: 1,
    borderColor: "#EAEAEA",
    marginBottom: SPACING.lg,
  },
  header: {
    paddingHorizontal: SPACING.md,
    paddingTop: SPACING.md,
    paddingBottom: SPACING.sm,
    backgroundColor: "#FFFFFF",
  },
  headerTitle: {
    fontSize: 16,
    fontWeight: "600" as const,
    color: COLORS.textPrimary,
    marginBottom: 4,
  },
  headerSubtitle: {
    fontSize: 13,
    color: COLORS.textSecondary,
  },
  headerAmount: {
    fontSize: 16,
    fontWeight: "600" as const,
    color: COLORS.textPrimary,
  },
  savingsHeader: {
    flexDirection: "row" as const,
    alignItems: "center" as const,
    justifyContent: "space-between" as const,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.md,
    backgroundColor: "#FFFFFF",
  },
  savingsList: {
    paddingHorizontal: SPACING.md,
    paddingBottom: SPACING.md,
    gap: SPACING.md,
  },
  sheetTitle: {
    fontSize: 20,
    fontWeight: "700" as const,
    color: COLORS.textPrimary,
    textAlign: "center" as const,
    marginBottom: SPACING.lg,
  },
  imageRow: {
    flexDirection: "row" as const,
    alignItems: "center" as const,
    gap: SPACING.md,
  },
  imageButton: {
    borderWidth: 1,
    borderColor: COLORS.primary,
    borderRadius: 12,
    paddingVertical: 12,
    paddingHorizontal: 14,
    alignItems: "center" as const,
    backgroundColor: "#FFFFFF",
  },
  imageButtonText: {
    color: COLORS.primary,
    fontSize: 13,
    fontWeight: "600" as const,
  },
  previewImage: {
    width: 112,
    height: 112,
    borderRadius: 16,
  },
  switchRow: {
    marginTop: SPACING.lg,
    flexDirection: "row" as const,
    alignItems: "center" as const,
    justifyContent: "space-between" as const,
  },
  switchText: {
    fontSize: 14,
    color: COLORS.textPrimary,
  },
  deleteButton: {
    marginTop: SPACING.md,
    alignItems: "center" as const,
  },
  deleteText: {
    color: "#C94A4A",
    fontSize: 15,
    fontWeight: "500" as const,
  },
  emptyText: {
    padding: SPACING.md,
    color: "#777777",
  },
};