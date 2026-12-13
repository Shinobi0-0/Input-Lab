import React, { useState } from "react";
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  Button,
  Pressable,
  Switch,
  Alert,
  FlatList,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const FAVORITE_FOODS = [
  { id: "1", title: "1. Adobo" },
  { id: "2", title: "2. Sinigang" },
  { id: "3", title: "3. Lechon" },
  { id: "4", title: "4. Halo-halo" },
  { id: "5", title: "5. Pancit" },
];

export default function App() {
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [secretPin, setSecretPin] = useState("");
  const [notes, setNotes] = useState("");
  const [count, setCount] = useState(0);
  const [isDarkMode, setIsDarkMode] = useState(false);

  const handleShowAlert = () => {
    Alert.alert(
      "Hello!",
      "You pressed the alert button.",
      [{ text: "OK" }]
    );
  };

  const renderHeader = () => (
    <View style={styles.headerSection}>
      <Text style={[styles.screenTitle, isDarkMode && styles.darkText]}>
        Input Lab
      </Text>

      {/* 1. TextInput for name + live greeting */}
      <Text style={[styles.label, isDarkMode && styles.darkSubtext]}>
        Your name
      </Text>
      <TextInput
        value={name}
        onChangeText={setName}
        placeholder="Enter your name"
        placeholderTextColor={isDarkMode ? "#888888" : "#999999"}
        style={[styles.input, isDarkMode && styles.darkInput]}
      />
      <Text style={[styles.greeting, isDarkMode && styles.darkText]}>
        {name.trim() ? `Hello, ${name.trim()}!` : "Hello, guest!"}
      </Text>

      {/* 2. TextInput for age (numeric) + optional secureTextEntry & multiline */}
      <Text style={[styles.label, isDarkMode && styles.darkSubtext]}>
        Age (numeric keyboard)
      </Text>
      <TextInput
        value={age}
        onChangeText={setAge}
        placeholder="e.g. 19"
        placeholderTextColor={isDarkMode ? "#888888" : "#999999"}
        keyboardType="numeric"
        style={[styles.input, isDarkMode && styles.darkInput]}
      />

      {/* Optional test inputs from Procedure #2 (can be removed afterward) */}
      <Text style={[styles.label, isDarkMode && styles.darkSubtext]}>
        PIN (secureTextEntry test)
      </Text>
      <TextInput
        value={secretPin}
        onChangeText={setSecretPin}
        placeholder="Enter PIN"
        placeholderTextColor={isDarkMode ? "#888888" : "#999999"}
        secureTextEntry={true}
        style={[styles.input, isDarkMode && styles.darkInput]}
      />

      <Text style={[styles.label, isDarkMode && styles.darkSubtext]}>
        Quick Notes (multiline test)
      </Text>
      <TextInput
        value={notes}
        onChangeText={setNotes}
        placeholder="Type multiple lines..."
        placeholderTextColor={isDarkMode ? "#888888" : "#999999"}
        multiline={true}
        numberOfLines={3}
        style={[
          styles.input,
          styles.multilineInput,
          isDarkMode && styles.darkInput,
        ]}
      />

      {/* 3. Counter with built-in Button components */}
      <Text style={[styles.label, isDarkMode && styles.darkSubtext]}>
        Counter
      </Text>
      <View style={styles.counterRow}>
        <View style={styles.buttonWrap}>
          <Button
            title="-"
            color={isDarkMode ? "#555555" : "#666666"}
            onPress={() => setCount((prev) => prev - 1)}
          />
        </View>
        <Text style={[styles.countValue, isDarkMode && styles.darkText]}>
          {count}
        </Text>
        <View style={styles.buttonWrap}>
          <Button
            title="+"
            color={isDarkMode ? "#555555" : "#666666"}
            onPress={() => setCount((prev) => prev + 1)}
          />
        </View>
      </View>

      {/* 4. Pressable button changing color while pressed */}
      <Pressable
        onPress={() => setCount(0)}
        style={({ pressed }) => [
          styles.pressableBtn,
          isDarkMode && styles.darkPressableBtn,
          pressed && (isDarkMode ? styles.darkPressableActive : styles.pressableActive),
        ]}
      >
        <Text style={styles.pressableText}>Reset counter (Pressable)</Text>
      </Pressable>

      {/* 5. Switch toggling Dark Mode */}
      <View style={styles.switchRow}>
        <Text style={[styles.switchLabel, isDarkMode && styles.darkText]}>
          Dark Mode
        </Text>
        <Switch
          value={isDarkMode}
          onValueChange={setIsDarkMode}
          trackColor={{ false: "#CCCCCC", true: "#666666" }}
          thumbColor={isDarkMode ? "#FFFFFF" : "#F4F3F4"}
        />
      </View>

      {/* 6. Alert button */}
      <View style={styles.alertWrap}>
        <Button
          title="SHOW ALERT"
          color={isDarkMode ? "#444444" : "#666666"}
          onPress={handleShowAlert}
        />
      </View>

      {/* 7. Heading above FlatList */}
      <Text style={[styles.sectionHeading, isDarkMode && styles.darkText]}>
        Favorite Foods
      </Text>
    </View>
  );

  return (
    <SafeAreaView
      style={[styles.safeArea, isDarkMode && styles.darkContainer]}
    >
      <FlatList
        data={FAVORITE_FOODS}
        keyExtractor={(item) => item.id}
        ListHeaderComponent={renderHeader}
        contentContainerStyle={styles.listContent}
        renderItem={({ item }) => (
          <View style={[styles.foodItem, isDarkMode && styles.darkFoodItem]}>
            <Text style={[styles.foodText, isDarkMode && styles.darkSubtext]}>
              {item.title}
            </Text>
          </View>
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },
  darkContainer: {
    backgroundColor: "#121212",
  },
  listContent: {
    padding: 18,
    paddingBottom: 32,
  },
  headerSection: {
    marginBottom: 4,
  },
  screenTitle: {
    fontSize: 26,
    fontWeight: "bold",
    color: "#111111",
    marginBottom: 14,
  },
  label: {
    fontSize: 13,
    fontWeight: "600",
    color: "#333333",
    marginBottom: 6,
  },
  input: {
    borderWidth: 1,
    borderColor: "#CCCCCC",
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 15,
    color: "#111111",
    backgroundColor: "#FFFFFF",
    marginBottom: 12,
  },
  darkInput: {
    borderColor: "#333333",
    backgroundColor: "#1E1E1E",
    color: "#FFFFFF",
  },
  multilineInput: {
    minHeight: 72,
    textAlignVertical: "top",
  },
  greeting: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#111111",
    marginBottom: 14,
  },
  counterRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 14,
  },
  buttonWrap: {
    width: 72,
  },
  countValue: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#111111",
  },
  pressableBtn: {
    backgroundColor: "#3B3B3B",
    paddingVertical: 13,
    borderRadius: 8,
    alignItems: "center",
    marginBottom: 16,
  },
  darkPressableBtn: {
    backgroundColor: "#2C2C2C",
  },
  pressableActive: {
    backgroundColor: "#111111",
  },
  darkPressableActive: {
    backgroundColor: "#555555",
  },
  pressableText: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "bold",
  },
  switchRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 16,
  },
  switchLabel: {
    fontSize: 16,
    fontWeight: "600",
    color: "#111111",
  },
  alertWrap: {
    marginBottom: 20,
  },
  sectionHeading: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#111111",
    marginBottom: 10,
  },
  foodItem: {
    backgroundColor: "#F5F5F5",
    paddingVertical: 12,
    paddingHorizontal: 14,
    borderRadius: 8,
    marginBottom: 8,
  },
  darkFoodItem: {
    backgroundColor: "#1E1E1E",
  },
  foodText: {
    fontSize: 15,
    color: "#222222",
  },
  darkText: {
    color: "#F5F5F5",
  },
  darkSubtext: {
    color: "#D0D0D0",
  },
});