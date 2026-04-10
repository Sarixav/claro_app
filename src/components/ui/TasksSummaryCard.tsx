import { ImageBackground, Text, View } from "react-native";
import { COLORS } from "../../theme/colors";
import { RADIUS } from "../../theme/radius";
import { FloatingButton } from "./FloatingButton";

type TasksSummaryCardProps = {
  remainingTasks: number;
  completedTasks: number;
  pendingTasks: number;
  taskTime: string;
  freeTime: string;
};

export function TasksSummaryCard({
  remainingTasks,
  completedTasks,
  pendingTasks,
  taskTime,
  freeTime,
}: TasksSummaryCardProps) {
  return (
    <View
      style={{
        marginBottom: 52,
        position: "relative",
      }}
    >
      <ImageBackground
        source={require("../../../assets/images/feather-bg.png")}
        imageStyle={{ borderRadius: RADIUS.xl }}
        style={{
          borderRadius: RADIUS.xl,
          overflow: "hidden",
        }}
      >
        <View
          style={{
            padding: 28,
            backgroundColor: "rgba(255,255,255,0.18)",
            borderRadius: RADIUS.xl,
          }}
        >
          <Text
            style={{
              fontSize: 16,
              fontWeight: "600",
              color: COLORS.textPrimary,
              marginBottom: 18,
            }}
          >
            Tareas de hoy
          </Text>

          <Text
            style={{
              fontSize: 24,
              fontWeight: "700",
              color: COLORS.textPrimary,
              marginBottom: 28,
            }}
          >
            Te quedan {remainingTasks} tareas
          </Text>

          <View style={{ gap: 14 }}>
            <View
              style={{
                flexDirection: "row",
                justifyContent: "space-between",
              }}
            >
              <Text
                style={{
                  fontSize: 16,
                  color: COLORS.textPrimary,
                  fontWeight: "600",
                }}
              >
                Completas
              </Text>
              <Text
                style={{
                  fontSize: 16,
                  color: COLORS.textPrimary,
                  fontWeight: "700",
                }}
              >
                {completedTasks}
              </Text>
            </View>

            <View
              style={{
                flexDirection: "row",
                justifyContent: "space-between",
              }}
            >
              <Text
                style={{
                  fontSize: 16,
                  color: COLORS.textPrimary,
                  fontWeight: "600",
                }}
              >
                Pendientes
              </Text>
              <Text
                style={{
                  fontSize: 16,
                  color: COLORS.textPrimary,
                  fontWeight: "700",
                }}
              >
                {pendingTasks}
              </Text>
            </View>

            <View
              style={{
                flexDirection: "row",
                justifyContent: "space-between",
                marginTop: 10,
              }}
            >
              <Text style={{ fontSize: 15, color: COLORS.textSecondary }}>
                Tiempo en tareas
              </Text>
              <Text style={{ fontSize: 15, color: COLORS.textSecondary }}>
                {taskTime}
              </Text>
            </View>

            <View
              style={{
                flexDirection: "row",
                justifyContent: "space-between",
              }}
            >
              <Text style={{ fontSize: 15, color: COLORS.textSecondary }}>
                Tiempo libre hoy
              </Text>
              <Text style={{ fontSize: 15, color: COLORS.textSecondary }}>
                {freeTime}
              </Text>
            </View>
          </View>
        </View>
      </ImageBackground>

      {/* Botón flotante oscuro */}
      <FloatingButton iconColor="#21A99B" bottom={-22} />
    </View>
  );
}