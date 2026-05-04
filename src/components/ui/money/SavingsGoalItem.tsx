import { Image, ImageSourcePropType, Pressable, Text, View } from "react-native";
import { COLORS } from "../../../theme/colors";
import { RADIUS } from "../../../theme/radius";
import { SPACING } from "../../../theme/spacing";

type SavingsGoalItemProps = {
  title: string;
  savedAmount: string;
  targetAmount: string;
  progress: number;
  image?: ImageSourcePropType;
  onPress?: () => void;
};

const fallbackImage = require("../../../../assets/images/feather-bg.png");

export function SavingsGoalItem({
  title,
  savedAmount,
  targetAmount,
  progress,
  image,
  onPress,
}: SavingsGoalItemProps) {
  console.log("🖼️ IMAGEN ITEM:", title, image);

  return (
    <Pressable
      onPress={onPress}
      style={{
        flexDirection: "row",
        alignItems: "center",
        padding: SPACING.md,
        backgroundColor: "#FFFFFF",
        borderRadius: RADIUS.lg,
        borderWidth: 1,
        borderColor: "#EAEAEA",
      }}
    >
      <Image
        source={image ?? fallbackImage}
        style={{
          width: 64,
          height: 64,
          borderRadius: 16,
          marginRight: SPACING.md,
          backgroundColor: "#E8F7F5",
        }}
        resizeMode="cover"
        onError={(error) => {
          console.log("❌ ERROR CARGANDO IMAGEN:", title, error.nativeEvent);
        }}
        onLoad={() => {
          console.log("✅ IMAGEN CARGADA:", title);
        }}
      />

      <View style={{ flex: 1 }}>
        <Text
          style={{
            fontSize: 16,
            fontWeight: "600",
            color: COLORS.textPrimary,
            marginBottom: 8,
          }}
        >
          {title}
        </Text>

        <View
          style={{
            height: 6,
            backgroundColor: "#D9D9D9",
            borderRadius: 999,
            overflow: "hidden",
            marginBottom: 8,
          }}
        >
          <View
            style={{
              width: `${Math.max(0, Math.min(progress, 1)) * 100}%`,
              height: "100%",
              backgroundColor: COLORS.primary,
              borderRadius: 999,
            }}
          />
        </View>

        <Text style={{ fontSize: 14, color: COLORS.textSecondary }}>
          {savedAmount} / {targetAmount}
        </Text>
      </View>

      <Text style={{ fontSize: 18, color: COLORS.textSecondary, marginLeft: 12 }}>
        ›
      </Text>
    </Pressable>
  );
}