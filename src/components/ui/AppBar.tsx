import { Image, Pressable, Text, View } from "react-native";
import { COLORS } from "../../theme/colors";
import { SPACING } from "../../theme/spacing";

type AppBarProps = {
  title?: string;
  leftIcon?: any;
  rightIcon?: any;
  onLeftPress?: () => void;
  onRightPress?: () => void;
};

export function AppBar({
  title,
  leftIcon,
  rightIcon,
  onLeftPress,
  onRightPress,
}: AppBarProps) {
  return (
    <View
      style={{
        top: 50,
        height: 35,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        paddingHorizontal: SPACING.md,
        backgroundColor: COLORS.background,
      }}
    >
      <Pressable
        onPress={onLeftPress}
        hitSlop={10}
        style={{
          width: 40,
          height: 40,
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {leftIcon ? (
          <Image
            source={leftIcon}
            resizeMode="contain"
            style={{
              width: 20,
              height: 20,
              tintColor: COLORS.textPrimary,
            }}
          />
        ) : (
          <View style={{ width: 24, height: 24 }} />
        )}
      </Pressable>

      <View
        style={{
          flex: 1,
          alignItems: "center",
          justifyContent: "center",
          paddingHorizontal: SPACING.sm,
        }}
      >
        <Text
          numberOfLines={1}
          style={{
            fontSize: 15,
            fontWeight: "600",
            color: COLORS.textPrimary,
            textAlign: "center",
            opacity: title ? 1 : 0,
          }}
        >
          {title || " "}
        </Text>
      </View>

      <Pressable
        onPress={onRightPress}
        hitSlop={10}
        style={{
          width: 40,
          height: 40,
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {rightIcon ? (
          <Image
            source={rightIcon}
            resizeMode="contain"
            style={{
              width: 24,
              height: 24,
              tintColor: COLORS.textPrimary,
            }}
          />
        ) : (
          <View style={{ width: 24, height: 24 }} />
        )}
      </Pressable>
    </View>
  );
}