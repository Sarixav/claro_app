import { Pressable, Text } from "react-native";
import { COLORS } from "../../theme/colors";
import { RADIUS } from "../../theme/radius";
import { SPACING } from "../../theme/spacing";

type ButtonProps = {
  label: string;
  onPress?: () => void;
  variant?: "primary" | "secondary";
  fullWidth?: boolean;
};

export function Button({
  label,
  onPress,
  variant = "primary",
  fullWidth = true,
}: ButtonProps) {
  const isPrimary = variant === "primary";

  return (
    <Pressable
      onPress={() => {
        console.log("BOTÓN PULSADO"); // 👈 IMPORTANTE para comprobar
        onPress?.(); // 👈 esto asegura que se ejecuta
      }}
      style={({ pressed }) => ({
        backgroundColor: isPrimary ? COLORS.primary : COLORS.surface,
        borderWidth: isPrimary ? 0 : 1,
        borderColor: COLORS.border,
        borderRadius: RADIUS.md,
        paddingVertical: 14,
        paddingHorizontal: SPACING.md,
        alignItems: "center",
        justifyContent: "center",
        width: fullWidth ? "100%" : "auto",
        opacity: pressed ? 0.8 : 1, // 👈 feedback visual
      })}
    >
      <Text
        style={{
          color: isPrimary ? "#FFFFFF" : COLORS.textPrimary,
          fontSize: 15,
          fontWeight: "600",
        }}
      >
        {label}
      </Text>
    </Pressable>
  );
}