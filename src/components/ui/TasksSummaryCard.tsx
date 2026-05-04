import { ImageBackground, Text, View } from "react-native";
import { COLORS } from "../../theme/colors";
import { RADIUS } from "../../theme/radius";
import { FloatingButton } from "./FloatingButton";

type Task = {
  id: string;
  title: string;
  completed: boolean;
  duration_minutes?: number | null;
};

type TasksSummaryCardProps = {
  tasks?: Task[];
  dayEndTime?: string;
  defaultTaskDuration?: number;
  dailyTaskGoal?: number;
  maxImportantTasks?: number;
  preferredTaskMoment?: string;
  workMinutesPerDay?: number;
  onFabPress?: () => void;
};

const safePositiveNumber = (value: unknown, fallback: number) => {
  const numberValue = Number(value);
  return Number.isFinite(numberValue) && numberValue > 0
    ? numberValue
    : fallback;
};

const formatMinutes = (minutes: number) => {
  if (!Number.isFinite(minutes) || minutes <= 0) return "0 min";

  const roundedMinutes = Math.round(minutes);
  const hours = Math.floor(roundedMinutes / 60);
  const mins = roundedMinutes % 60;

  if (hours === 0) return `${mins} min`;
  if (mins === 0) return `${hours} h`;

  return `${hours} h ${mins} min`;
};

const getMinutesUntilTime = (endTime = "23:30") => {
  const [hours = 23, minutes = 30] = endTime.split(":").map(Number);

  const now = new Date();
  const end = new Date();

  end.setHours(hours || 23);
  end.setMinutes(minutes || 30);
  end.setSeconds(0);
  end.setMilliseconds(0);

  const diff = end.getTime() - now.getTime();

  return Math.max(Math.floor(diff / 60000), 0);
};

const getTaskDuration = (task: Task, defaultTaskDuration: number) => {
  return safePositiveNumber(task.duration_minutes, defaultTaskDuration);
};

const getTaskMessage = ({
  pendingTasks,
  completedTasks,
  pendingMinutes,
  freeMinutes,
  dailyTaskGoal,
  maxImportantTasks,
}: {
  pendingTasks: number;
  completedTasks: number;
  pendingMinutes: number;
  freeMinutes: number;
  dailyTaskGoal: number;
  maxImportantTasks: number;
}) => {
  if (pendingTasks === 0 && completedTasks > 0 && freeMinutes >= 120) {
    return "Ya has terminado lo importante. Te queda margen para descansar o hacer algo que te apetezca.";
  }

  if (pendingTasks === 0 && completedTasks > 0) {
    return "Tareas listas. Hoy ya has avanzado, ahora también cuenta descansar.";
  }

  if (pendingTasks === 0) {
    return "No tienes tareas pendientes para hoy. Puedes aprovechar el día con calma.";
  }

  if (freeMinutes <= 0) {
    return "Hoy vas bastante justa de tiempo. Quédate con lo esencial y no te exijas de más.";
  }

  if (pendingMinutes > freeMinutes) {
    return "No cabe todo hoy. Elige lo importante y deja espacio para respirar.";
  }

  if (freeMinutes >= 180 && pendingTasks <= 2) {
    return "Te queda buen margen libre. Una tarea pequeña ahora puede dejarte el día más ligero.";
  }

  if (freeMinutes >= 120 && completedTasks === 0) {
    return "Tienes margen para empezar sin prisa. Haz una tarea sencilla y luego decides.";
  }

  if (pendingTasks > maxImportantTasks) {
    return `Para ir sin agobios, quédate con ${maxImportantTasks} tareas importantes.`;
  }

  if (pendingTasks >= dailyTaskGoal && completedTasks > 0) {
    return "Ya has avanzado. Sigue una a una, sin cargar demasiado el día.";
  }

  if (pendingTasks >= dailyTaskGoal) {
    return "Tienes varias tareas por delante. Empieza por una pequeña para coger ritmo.";
  }

  if (completedTasks > 0) {
    return "Buen avance. Te queda una parte manejable del día.";
  }

  return "Empieza por algo pequeño. Activarte ahora hará el resto más fácil.";
};

const getProgressText = ({
  completedTasks,
  totalTasks,
  freeMinutes,
}: {
  completedTasks: number;
  totalTasks: number;
  freeMinutes: number;
}) => {
  if (totalTasks === 0) {
    if (freeMinutes >= 180) {
      return "Hoy tienes margen libre. Puedes usar una parte para avanzar y otra para desconectar.";
    }

    return "No tienes tareas añadidas para hoy.";
  }

  const progress = Math.round((completedTasks / totalTasks) * 100);

  if (progress === 0) {
    return "Aún no has empezado, pero una sola tarea ya cambia el ritmo del día.";
  }

  if (progress < 50) {
    return `Llevas un ${progress}% completado. Poco a poco también cuenta.`;
  }

  if (progress < 100) {
    return `Ya llevas un ${progress}% completado. Vas bastante bien.`;
  }

  return "Has completado todo lo previsto para hoy. Muy bien hecho.";
};

export function TasksSummaryCard({
  tasks = [],
  dayEndTime = "23:30",
  defaultTaskDuration = 30,
  dailyTaskGoal = 5,
  maxImportantTasks = 3,
  preferredTaskMoment = "cuando tengas más energía",
  workMinutesPerDay = 480,
  onFabPress,
}: TasksSummaryCardProps) {
  const safeTasks = Array.isArray(tasks) ? tasks : [];

  const safeDefaultTaskDuration = safePositiveNumber(defaultTaskDuration, 30);
  const safeDailyTaskGoal = safePositiveNumber(dailyTaskGoal, 5);
  const safeMaxImportantTasks = safePositiveNumber(maxImportantTasks, 3);
  const safeWorkMinutesPerDay = safePositiveNumber(workMinutesPerDay, 480);

  const completedTasks = safeTasks.filter((task) => task.completed).length;
  const pendingTasks = safeTasks.filter((task) => !task.completed);
  const pendingTasksCount = pendingTasks.length;
  const totalTasks = safeTasks.length;

  const pendingTaskMinutes = pendingTasks.reduce((total, task) => {
    return total + getTaskDuration(task, safeDefaultTaskDuration);
  }, 0);

  const minutesUntilSleep = getMinutesUntilTime(dayEndTime);

  const workMinutesToday = Math.min(safeWorkMinutesPerDay, minutesUntilSleep);

  const occupiedMinutesToday = pendingTaskMinutes + workMinutesToday;

  const freeMinutesToday = Math.max(
    minutesUntilSleep - occupiedMinutesToday,
    0
  );

  const message = getTaskMessage({
    pendingTasks: pendingTasksCount,
    completedTasks,
    pendingMinutes: pendingTaskMinutes,
    freeMinutes: freeMinutesToday,
    dailyTaskGoal: safeDailyTaskGoal,
    maxImportantTasks: safeMaxImportantTasks,
  });

  const progressText = getProgressText({
    completedTasks,
    totalTasks,
    freeMinutes: freeMinutesToday,
  });

  return (
    <View
      style={{
        marginBottom: 72,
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
            padding: 24,
            paddingBottom: 54,
            backgroundColor: "rgba(255,255,255,0.24)",
            borderRadius: RADIUS.xl,
          }}
        >
          <Text
            style={{
              fontSize: 14,
              fontWeight: "600",
              color: COLORS.textPrimary,
              marginBottom: 8,
            }}
          >
            Tareas de hoy
          </Text>

          <Text
            style={{
              fontSize: 26,
              fontWeight: "800",
              color: COLORS.textPrimary,
              letterSpacing: -0.3,
              marginBottom: 6,
            }}
          >
            {pendingTasksCount === 0
              ? "Todo en orden"
              : `Te quedan ${pendingTasksCount} tareas`}
          </Text>

          <Text
            style={{
              fontSize: 13,
              color: COLORS.textSecondary,
              lineHeight: 18,
              marginBottom: 14,
            }}
          >
            {message}
          </Text>

          <Text
            style={{
              fontSize: 13,
              color: COLORS.textSecondary,
              lineHeight: 18,
              marginBottom: 22,
            }}
          >
            Mejor momento para avanzar: {preferredTaskMoment}.
          </Text>

          <View
            style={{
              backgroundColor: "rgba(255,255,255,0.62)",
              borderRadius: 18,
              padding: 14,
              gap: 12,
            }}
          >
            <Row label="Completadas" value={`${completedTasks}`} strong />
            <Row label="Pendientes" value={`${pendingTasksCount}`} />
            <Row label="Tiempo en tareas" value={formatMinutes(pendingTaskMinutes)} />
            <Row label="Jornada laboral" value={formatMinutes(workMinutesToday)} />
            <Row label="Tiempo libre hoy" value={formatMinutes(freeMinutesToday)} strong />

            <View
              style={{
                height: 1,
                backgroundColor: "rgba(0,0,0,0.08)",
                marginVertical: 2,
              }}
            />

            <Row
              label="Objetivo diario"
              value={`${safeDailyTaskGoal} tareas`}
              strong
            />
          </View>

          <Text
            style={{
              fontSize: 13,
              color: COLORS.textSecondary,
              lineHeight: 18,
              marginTop: 14,
            }}
          >
            {progressText}
          </Text>
        </View>
      </ImageBackground>

      <FloatingButton iconColor="#21A99B" bottom={-22} onPress={onFabPress} />
    </View>
  );
}

function Row({
  label,
  value,
  strong = false,
}: {
  label: string;
  value: string;
  strong?: boolean;
}) {
  return (
    <View
      style={{
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        gap: 16,
      }}
    >
      <Text
        style={{
          flex: 1,
          fontSize: 14,
          color: COLORS.textPrimary,
          fontWeight: strong ? "700" : "500",
        }}
      >
        {label}
      </Text>

      <Text
        style={{
          fontSize: 14,
          color: COLORS.textPrimary,
          fontWeight: strong ? "800" : "600",
        }}
      >
        {value}
      </Text>
    </View>
  );
}