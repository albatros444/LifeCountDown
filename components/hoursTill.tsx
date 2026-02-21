import { View } from "react-native";
import { ThemedText } from "./themed-text";

export default function HoursTill({ hoursTillAge }) {
  return (
    <View>
      <ThemedText type="bigNumber">{hoursTillAge} hours</ThemedText>
    </View>
  );
}
