import BirthdayAndDateInput from "@/components/birthdayAndDateInput";
import DaysTill from "@/components/daysTill";
import HoursTill from "@/components/hoursTill";
import { ThemedText } from "@/components/themed-text";
import { useState } from "react";
import { StyleSheet, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function HomeScreen() {
  const [hoursTillAge, setHoursTillAge] = useState(0);
  const [daysTillAge, setDaysTillAge] = useState(0);

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <View style={styles.mainContainer}>
        <ThemedText type="title">Life CountDown</ThemedText>
        <DaysTill daysTillAge={daysTillAge} />
        <HoursTill hoursTillAge={hoursTillAge} />
        <BirthdayAndDateInput
          setHoursTillAge={setHoursTillAge}
          setDaysTillAge={setDaysTillAge}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  mainContainer: {
    // flexDirection: "row",
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "hsl(31, 93%, 89%)",
  },
  // titleContainer: {
  //   flexDirection: "row",
  //   alignItems: "center",
  //   gap: 8,
  // },
  // stepContainer: {
  //   gap: 8,
  //   marginBottom: 8,
  // },
  // reactLogo: {
  //   height: 178,
  //   width: 290,
  //   bottom: 0,
  //   left: 0,
  //   position: "absolute",
  // },
});
