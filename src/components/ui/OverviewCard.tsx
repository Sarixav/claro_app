import { ImageBackground, Text, View } from "react-native";
import { COLORS } from "../../theme/colors";
import { RADIUS } from "../../theme/radius";
import { SPACING } from "../../theme/spacing";

type OverviewCardProps = {
  userName: string;
  statusText: string;
  availableAmount: string;
  dailyLimit: string;
  importantTasks: number;
  pendingTasks: number;
  totalMoney: string;
  spentToday?: string;
};

const cleanAmount = (value: string) => {
  const cleaned = value.replace(/[^\d.,-]/g, "");

  if (!cleaned) return 0;

  if (cleaned.includes(",")) {
    return Number(cleaned.replace(/\./g, "").replace(",", "."));
  }

  return Number(cleaned);
};

const formatMoney = (amount: number) => {
  const hasDecimals = amount % 1 !== 0;

  return `${Math.max(amount, 0).toLocaleString("es-ES", {
    minimumFractionDigits: hasDecimals ? 2 : 0,
    maximumFractionDigits: 2,
  })} €`;
};
const getStatusMessage = ({
  ratio,
  importantTasks,
  pendingTasks,
  fallback,
}: {
  ratio: number;
  importantTasks: number;
  pendingTasks: number;
  fallback: string;
}) => {
  const veryLowMoney = ratio < 0.1;
  const lowMoney = ratio < 0.25;
  const hasImportantTasks = importantTasks > 0;
  const hasManyTasks = pendingTasks >= 5;
  const hasNoTasks = importantTasks === 0 && pendingTasks === 0;

  if (veryLowMoney && hasImportantTasks) {
    return "Hoy quédate con lo imprescindible. Paso a paso, lo tienes.";
  }

  if (veryLowMoney && hasManyTasks) {
    return "Hoy puedes ir con calma: elige pocas cosas y hazlas bien.";
  }

  if (veryLowMoney) {
    return "Hoy toca cuidar el margen, sin agobios y con cabeza.";
  }

  if (lowMoney && hasImportantTasks) {
    return "Buen día para priorizar lo importante y simplificar gastos.";
  }

  if (lowMoney) {
    return "Vas bien si hoy te mantienes cerca de lo esencial.";
  }

  if (hasImportantTasks && hasManyTasks) {
    return "Tienes varias cosas por delante. Empieza por una importante.";
  }

  if (hasImportantTasks) {
    return "Hoy céntrate en lo importante. Lo demás puede esperar.";
  }

  if (hasManyTasks) {
    return "Hay varias tareas, pero no hace falta hacerlo todo de golpe.";
  }

  if (hasNoTasks) {
    return "Hoy tienes el día bastante despejado. Respira un poco.";
  }

  return fallback;
};

const getSavingMessage = ({
  dailyLimit,
  spentToday,
}: {
  dailyLimit: number;
  spentToday: number;
}) => {
  if (dailyLimit <= 0) {
    return "Pequeñas decisiones hoy pueden darte más margen mañana.";
  }

  const difference = dailyLimit - spentToday;
  const monthlyProjection = difference * 30;

  if (spentToday <= 0) {
    return `Si hoy te mantienes por debajo de ${formatMoney(
      dailyLimit
    )}, podrías guardar un poco más este mes.`;
  }

  if (difference > 0) {
    return `Hoy vas ${formatMoney(
      difference
    )} por debajo de tu límite. Si sigues así, podrías ahorrar unos ${formatMoney(
      monthlyProjection
    )} este mes.`;
  }

  if (difference === 0) {
    return "Hoy estás justo en tu límite recomendado. Vas con buen control.";
  }

  return "Hoy te has pasado un poco del límite, pero puedes compensarlo con calma estos días.";
};

export function OverviewCard({
  userName,
  statusText,
  availableAmount,
  dailyLimit,
  importantTasks,
  pendingTasks,
  totalMoney,
  spentToday = "0€",
}: OverviewCardProps) {
  const available = cleanAmount(availableAmount);
  const total = cleanAmount(totalMoney);
  const daily = cleanAmount(dailyLimit);
  const spent = cleanAmount(spentToday);

  const ratio = total > 0 ? available / total : 0;

  const message = getStatusMessage({
    ratio,
    importantTasks,
    pendingTasks,
    fallback: statusText,
  });

  const savingMessage = getSavingMessage({
    dailyLimit: daily,
    spentToday: spent,
  });

  return (
    <ImageBackground
      source={require("../../../assets/images/feather-bg.png")}
      imageStyle={{ borderRadius: RADIUS.xl }}
      style={{
        borderRadius: RADIUS.xl,
        overflow: "hidden",
        marginBottom: SPACING.lg,
      }}
    >
      <View
        style={{
          padding: 24,
          backgroundColor: "rgba(255,255,255,0.24)",
        }}
      >
        <Text
          style={{
            fontSize: 20,
            fontWeight: "700",
            color: COLORS.textPrimary,
            marginBottom: 6,
          }}
        >
          ¡Hola {userName}!
        </Text>

        <Text
          style={{
            fontSize: 14,
            color: COLORS.textPrimary,
            lineHeight: 20,
            fontWeight: "600",
            marginBottom: 6,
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
          Tu dinero y tus tareas están organizados en un mismo lugar.
        </Text>

        <Text
          style={{
            fontSize: 34,
            fontWeight: "800",
            color: COLORS.textPrimary,
            letterSpacing: -0.5,
            marginBottom: 6,
          }}
        >
          {formatMoney(available)}
        </Text>

        <Text
          style={{
            fontSize: 13,
            color: COLORS.textSecondary,
            lineHeight: 18,
            marginBottom: 22,
          }}
        >
          {savingMessage}
        </Text>

        <View
          style={{
            backgroundColor: "rgba(255,255,255,0.62)",
            borderRadius: 18,
            padding: 14,
            gap: 12,
          }}
        >
          <Row label="Puedes gastar hoy" value={formatMoney(daily)} strong />
          <Row label="Gastado hoy" value={formatMoney(spent)} />
          <Row label="Imprescindibles de hoy" value={`${importantTasks}`} />
          <Row label="Tareas pendientes" value={`${pendingTasks}`} />

          <View
            style={{
              height: 1,
              backgroundColor: "rgba(0,0,0,0.08)",
              marginVertical: 2,
            }}
          />

          <Row label="Dinero total que tienes" value={formatMoney(total)} strong />
        </View>
      </View>
    </ImageBackground>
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