import { useState } from "react";
import { Text, View } from "react-native";
import { COLORS } from "../../../theme/colors";
import { RADIUS } from "../../../theme/radius";
import { SPACING } from "../../../theme/spacing";
import { Button } from "../Button";
import { TabSwitch } from "../TabSwitch";
import { FixedExpenseItem } from "./FixedExpenseItem";
import { SavingsGoalItem } from "./SavingsGoalItem";
import { UnexpectedExpenseItem } from "./UnexpectedExpenseItem";

export function MoneyTabsSection() {
  const [activeTab, setActiveTab] = useState("Gastos fijos");

  return (
    <View>
      <TabSwitch
        tabs={["Gastos fijos", "Imprevistos", "Ahorros"]}
        activeTab={activeTab}
        onChange={setActiveTab}
      />

      {activeTab === "Gastos fijos" && (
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
                Todos tus gastos fijos controlados
              </Text>

              <Text
                style={{
                  fontSize: 13,
                  color: COLORS.textSecondary,
                }}
              >
                Al marcarlo, se calculará de nuevo tu dinero
              </Text>
            </View>

            <FixedExpenseItem
              title="Alquiler"
              category="Vivienda"
              amount="800 €"
              checked
            />
            <FixedExpenseItem
              title="Netflix"
              category="Suscripciones"
              amount="12 €"
              checked
            />
            <FixedExpenseItem
              title="Teléfono / Internet"
              category="Facturas"
              amount="80 €"
              checked
            />
            <FixedExpenseItem
              title="Otros"
              category="Otros"
              amount="100 €"
              checked
            />
          </View>

          <Button label="Añadir gasto fijo" onPress={() => {}} />
        </>
      )}

      {activeTab === "Imprevistos" && (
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
            <View
              style={{
                flexDirection: "row",
                alignItems: "flex-start",
                justifyContent: "space-between",
                paddingHorizontal: SPACING.md,
                paddingTop: SPACING.md,
                paddingBottom: SPACING.sm,
                backgroundColor: "#FFFFFF",
              }}
            >
              <View style={{ flex: 1, marginRight: SPACING.md }}>
                <Text
                  style={{
                    fontSize: 16,
                    fontWeight: "600",
                    color: COLORS.textPrimary,
                    marginBottom: 4,
                  }}
                >
                  Todos tus imprevistos cubiertos
                </Text>

                <Text
                  style={{
                    fontSize: 13,
                    color: COLORS.textSecondary,
                  }}
                >
                  No tendrás nada de que preocuparte
                </Text>
              </View>

              <View
                style={{
                  flexDirection: "row",
                  alignItems: "center",
                }}
              >
                <Text
                  style={{
                    fontSize: 16,
                    fontWeight: "600",
                    color: COLORS.textPrimary,
                    marginRight: 12,
                  }}
                >
                  150 €
                </Text>

                <Text
                  style={{
                    fontSize: 18,
                    color: COLORS.textSecondary,
                  }}
                >
                  ›
                </Text>
              </View>
            </View>

            <UnexpectedExpenseItem title="Mascota" amount="150 €" />
            <UnexpectedExpenseItem title="Seguro médico" amount="100 €" />
            <UnexpectedExpenseItem title="Reparación coche" amount="200 €" />
            <UnexpectedExpenseItem title="Hogar" amount="150 €" />
          </View>

          <Button label="Añadir imprevisto" onPress={() => {}} />
        </>
      )}

      {activeTab === "Ahorros" && (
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
            <View
              style={{
                flexDirection: "row",
                alignItems: "center",
                justifyContent: "space-between",
                paddingHorizontal: SPACING.md,
                paddingVertical: SPACING.md,
                backgroundColor: "#FFFFFF",
              }}
            >
              <Text
                style={{
                  fontSize: 16,
                  fontWeight: "500",
                  color: COLORS.textPrimary,
                }}
              >
                Ahorros generales
              </Text>

              <View style={{ flexDirection: "row", alignItems: "center" }}>
                <Text
                  style={{
                    fontSize: 16,
                    fontWeight: "600",
                    color: COLORS.textPrimary,
                    marginRight: 12,
                  }}
                >
                  3.500€
                </Text>

                <Text
                  style={{
                    fontSize: 18,
                    color: COLORS.textSecondary,
                  }}
                >
                  ›
                </Text>
              </View>
            </View>

            <View style={{ paddingHorizontal: SPACING.md, paddingBottom: SPACING.md, gap: SPACING.md }}>
              <SavingsGoalItem
                title="Vacaciones"
                savedAmount="550€"
                targetAmount="800€"
                progress={0.6875}
                image={require("../../../../assets/images/feather-bg.png")}
              />

              <SavingsGoalItem
                title="Móvil nuevo"
                savedAmount="120€"
                targetAmount="500€"
                progress={0.24}
                image={require("../../../../assets/images/feather-bg.png")}
              />

              <SavingsGoalItem
                title="Patines"
                savedAmount="50€"
                targetAmount="110€"
                progress={0.45}
                image={require("../../../../assets/images/feather-bg.png")}
              />
            </View>
          </View>

          <Button label="Añadir ahorro" onPress={() => {}} />
        </>
      )}
    </View>
  );
}