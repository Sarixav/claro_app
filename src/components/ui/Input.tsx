import { Text, TextInput, View } from "react-native";
import { COLORS } from "../../theme/colors";
import { RADIUS } from "../../theme/radius";
import { SPACING } from "../../theme/spacing";

type InputProps = {
  label?: string;
  placeholder?: string;
  value?: string;
  onChangeText?: (text: string) => void;
};

export function Input({
  label,
  placeholder,
  value,
  onChangeText,
}: InputProps) {
  return (
    <View style={{ marginBottom: SPACING.md }}>
      {label ? (
        <Text
          style={{
            marginBottom: 6,
            fontSize: 13,
            color: COLORS.textSecondary,
          }}
        >
          {label}
        </Text>
      ) : null}

      <TextInput
        placeholder={placeholder}
        placeholderTextColor={COLORS.textSecondary}
        value={value}
        onChangeText={onChangeText}
        style={{
          backgroundColor: COLORS.surface,
          borderWidth: 1,
          borderColor: COLORS.border,
          borderRadius: RADIUS.md,
          paddingHorizontal: SPACING.md,
          paddingVertical: 14,
          fontSize: 15,
          color: COLORS.textPrimary,
        }}
      />
    </View>
  );
}