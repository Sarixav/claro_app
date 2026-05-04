import { Pressable, Text } from "react-native";

type FloatingButtonProps = {
  onPress?: () => void;
  bottom?: number;
  iconColor?: string;
};

export function FloatingButton({
  onPress,
  bottom = -22,
  iconColor = "#21A99B",
}: FloatingButtonProps) {
  return (
    <Pressable
      onPress={() => {
        console.log("BOTÓN + TAREAS PULSADO");
        onPress?.();
      }}
      style={{
        position: "absolute",
        bottom,
        alignSelf: "center",
        width: 58,
        height: 58,
        borderRadius: 16,
        backgroundColor: "#F3F3F3",
        justifyContent: "center",
        alignItems: "center",
        shadowColor: "#000",
        shadowOpacity: 0.14,
        shadowRadius: 8,
        shadowOffset: { width: 0, height: 4 },
        elevation: 5,
        zIndex: 20,
      }}
    >
      <Text
        style={{
          fontSize: 30,
          lineHeight: 32,
          color: iconColor,
          fontWeight: "400",
          marginTop: -1,
        }}
      >
        +
      </Text>
    </Pressable>
  );
}