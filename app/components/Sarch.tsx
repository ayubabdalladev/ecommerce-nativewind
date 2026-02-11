import React from "react";
import { TextInput, TouchableOpacity, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useSettings } from "../context/SettingsContext";

const Sarch = () => {
  const { language, isDarkMode } = useSettings();

  const inputBg = isDarkMode ? "bg-[#334155]" : "bg-[#f3f3f3]";
  const placeholderColor = isDarkMode ? "#94a3b8" : "#9ca3af";
  const textColor = isDarkMode ? "text-gray-100" : "text-gray-900";
  const iconColor = isDarkMode ? "#cbd5e1" : "#111827";

  return (
    <View className="mx-3 mt-2 flex-row items-center justify-between">
      <View className={`mr-3 h-12 flex-1 flex-row items-center rounded-2xl px-3 ${inputBg}`}>
        <Ionicons name="search-outline" size={20} color={placeholderColor} />
        <TextInput
          placeholder={language === "ar" ? "????..." : "Search..."}
          placeholderTextColor={placeholderColor}
          className={`ml-2 flex-1 text-[15px] ${textColor}`}
        />
      </View>

      <TouchableOpacity className={`h-12 w-12 items-center justify-center rounded-2xl ${inputBg}`}>
        <Ionicons name="options-outline" size={20} color={iconColor} />
      </TouchableOpacity>
    </View>
  );
};

export default Sarch;