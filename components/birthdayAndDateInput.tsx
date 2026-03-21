//   /- don't need this code, but don't remove just in case
//   format:  new Date(2023 + years, 0, 1);-   Jan 1, 2023 + years

import EvilIcons from "@expo/vector-icons/EvilIcons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import DateTimePicker from "@react-native-community/datetimepicker";
import { useEffect, useState } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { ThemedText } from "./themed-text";

export default function BirthdayAndDateInput({
  setHoursTillAge,
  setDaysTillAge,
}) {
  const [birthday, setBirthday] = useState(new Date());
  const [age, setAge] = useState("");
  const [showPicker, setShowPicker] = useState(false);
  const [intervalId, setIntervalId] = useState(null);

  useEffect(() => {
    loadFromLocalStorage("birthday");
    loadFromLocalStorage("age");
  }, []);

  useEffect(() => {
    if (birthday && age) {
      getCountDown(age, birthday);
      if (intervalId) {
        clearInterval(intervalId);
      }
      const newIntervalId = setInterval(() => {
        getCountDown(age, birthday);
      }, 25000);
      setIntervalId(newIntervalId);
    }
  }, [birthday, age]);

  /////functions////

  const saveToLocalStorage = async (key: string, value) => {
    try {
      // console.log("save key", key);
      if (key === "birthday") {
        await AsyncStorage.setItem(key, value.toISOString());
      } else if (key === "age") {
        await AsyncStorage.setItem(key, value.toString());
      }
    } catch (error) {
      console.log(error);
    }
  };

  const loadFromLocalStorage = async (key: string) => {
    try {
      const value = await AsyncStorage.getItem(key);
      if (value !== null) {
        if (key === "birthday") {
          setBirthday(new Date(value));
        } else if (key === "age") {
          setAge(value);
        }
      }
    } catch (error) {
      console.error(error);
    }
  };

  const getCountDown = (age: string, birthday: Date) => {
    // console.log("getCountDown", age, birthday);
    const todayMils = new Date().getTime();
    const birthdayOnAgeMils = new Date(
      birthday.getFullYear() + Number(age),
      birthday.getMonth(),
      birthday.getDate()
    ).getTime();
    const timeRemainsMils = birthdayOnAgeMils - todayMils;
    const daysRemains = Math.round(timeRemainsMils / 86400000);
    const hoursRemains = Math.round(timeRemainsMils / 3600000);
    setDaysTillAge(daysRemains);
    setHoursTillAge(hoursRemains);
    console.log("____");
    // console.log(age, birthday);
    // console.log(daysRemains, hoursRemains); //~7274, ~ 174582
  };

  const showDatePicker = () => {
    setShowPicker(true);
  };
  const onBirthdayChange = (event, selectedDate) => {
    const newBirthday = selectedDate || birthday;
    // console.log(newBirthday);
    setBirthday(newBirthday);
    setShowPicker(Platform.OS === "ios"); //iOS keeps picker open
    saveToLocalStorage("birthday", selectedDate);
  };

  const onAgeChange = (selectedAge) => {
    // console.log("onAgeChange", selectedAge);
    setAge(selectedAge);
    if (selectedAge !== undefined) {
      saveToLocalStorage("age", selectedAge);
    }
  };
  //////////////

  return (
    <View style={styles.container}>
      <TouchableOpacity
        onPress={showDatePicker}
        style={{ justifyContent: "center" }}
      >
        <View style={styles.birthdayContainer}>
          <EvilIcons name="calendar" size={44} color="black" />
          <ThemedText type="subtitle">Select your birthday</ThemedText>
        </View>
      </TouchableOpacity>
      <KeyboardAvoidingView
        // style={styles.container}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        keyboardVerticalOffset={Platform.OS === "ios" ? 0 : 20} // Adjust if needed
      >
        <View style={styles.ageContainer}>
          <TextInput
            style={styles.textInput}
            onChangeText={onAgeChange}
            value={age}
            placeholder={age.toString()}
          />
          <ThemedText type="subtitle" style={{ marginLeft: 8 }}>
            Type age to count to
          </ThemedText>
        </View>
      </KeyboardAvoidingView>
      {showPicker && (
        <DateTimePicker
          value={birthday}
          mode="date"
          display={Platform.OS === "ios" ? "spinner" : "default"}
          onChange={onBirthdayChange}
          maximumDate={new Date(2100, 11, 31)}
          minimumDate={new Date(1900, 0, 1)}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    justifyContent: "center",
    padding: 20,
    // backgroundColor: "blue",
  },
  textInput: {
    // flex: 1,
    height: 40,
    width: 50,
    marginBlock: 5,
    paddingVertical: 6,
    // includeFontPadding: false,
    borderWidth: 1,
    borderColor: "green",
    fontSize: 20,
    fontWeight: "semibold",
    paddingLeft: 12,
    // backgroundColor: "red",
  },
  birthdayContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    // backgroundColor: "red",
  },

  ageContainer: {
    flexDirection: "row",
    alignItems: "center",
    // backgroundColor: "blue",
  },
});
