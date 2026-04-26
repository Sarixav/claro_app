import { useState } from "react";
import { Text, TextInput, View } from "react-native";
import { COLORS } from "../../theme/colors";
import { SPACING } from "../../theme/spacing";

type InputProps = {
  label: string;
  value: string;
  onChangeText: (text: string) => void;
  placeholder?: string;
};

export function Input({
  label,
  value,
  onChangeText,
  placeholder,
}: InputProps) {
  const [focused, setFocused] = useState(false);

  return (
    <View
      style={{
        backgroundColor: "#FFFFFF",
        paddingHorizontal: SPACING.md,
        paddingTop: SPACING.md,
        paddingBottom: 8,
        borderRadius: 16,
        marginBottom: SPACING.md,
      }}
    >
      {/* LABEL */}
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

      {/* INPUT */}
      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor="#A0A0A0"
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        style={{
          fontSize: 16,
          color: COLORS.textPrimary,
          paddingVertical: 4,
        }}
      />

      {/* LINEA INFERIOR */}
      <View
        style={{
          height: 2,
          marginTop: 8,
          backgroundColor: focused ? COLORS.primary : "#E0E0E0",
          borderRadius: 2,
        }}
      />
    </View>
  );
}