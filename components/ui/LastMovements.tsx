import { createClient } from "@supabase/supabase-js";
import React, { useEffect, useState } from "react";
import { ActivityIndicator, Text, View } from "react-native";

const supabaseUrl = process.env.EXPO_PUBLIC_SUPABASE_URL!;
const supabaseKey = process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY!;

const supabase = createClient(supabaseUrl, supabaseKey);

type LastMovementsProps = {
  refreshKey?: number;
};

type Movement = {
  id: string;
  type: "expense" | "income";
  name: string;
  amount: number;
  created_at: string;
};

export function LastMovements({ refreshKey }: LastMovementsProps) {
  const [movements, setMovements] = useState<Movement[]>([]);
  const [loading, setLoading] = useState(true);

  const getLastMovements = async () => {
    setLoading(true);

    const { data, error } = await supabase
      .from("movements")
      .select("id, type, name, amount, created_at")
      .order("created_at", { ascending: false })
      .limit(3);

    if (error) {
      console.log("Error cargando últimos movimientos:", error.message);
      setLoading(false);
      return;
    }

    setMovements((data as Movement[]) || []);
    setLoading(false);
  };

  useEffect(() => {
    getLastMovements();
  }, [refreshKey]);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Últimos movimientos</Text>

      {loading ? (
        <ActivityIndicator />
      ) : movements.length === 0 ? (
        <Text style={styles.emptyText}>
          Aún no has añadido ningún movimiento.
        </Text>
      ) : (
        movements.map((movement) => {
          const isExpense = movement.type === "expense";
          const amountText = `${isExpense ? "-" : "+"}${movement.amount} €`;

          return (
            <View key={movement.id} style={styles.item}>
              <View>
                <Text style={styles.name}>{movement.name}</Text>
                <Text style={styles.type}>
                  {isExpense ? "Gasto" : "Ingreso"}
                </Text>
              </View>

              <Text
                style={[
                  styles.amount,
                  { color: isExpense ? "#D9534F" : "#21A99B" },
                ]}
              >
                {amountText}
              </Text>
            </View>
          );
        })
      )}
    </View>
  );
}

const styles = {
  container: {
    marginTop: 0,
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    padding: 16,
  },
  title: {
    fontSize: 18,
    fontWeight: "700" as const,
    color: "#222222",
    marginBottom: 16,
  },
  emptyText: {
    fontSize: 14,
    color: "#777777",
  },
  item: {
    flexDirection: "row" as const,
    justifyContent: "space-between" as const,
    alignItems: "center" as const,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#EEEEEE",
  },
  name: {
    fontSize: 15,
    fontWeight: "600" as const,
    color: "#222222",
  },
  type: {
    fontSize: 13,
    color: "#777777",
    marginTop: 2,
  },
  amount: {
    fontSize: 15,
    fontWeight: "700" as const,
  },
};