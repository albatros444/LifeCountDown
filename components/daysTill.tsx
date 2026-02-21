import { View } from "react-native";
import { ThemedText } from "./themed-text";

export default function DaysTill({ daysTillAge }) {
  return (
    <View>
      <ThemedText type="bigNumber">{daysTillAge} days</ThemedText>
    </View>
  );
}
