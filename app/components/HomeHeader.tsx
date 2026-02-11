import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { Image, Text, TouchableOpacity, View } from "react-native";
import { useRouter } from "expo-router";
import { useSettings } from "../context/SettingsContext";

const labels = {
  en: {
    hello: "Hello Ayub",
    morning: "Good Morning!",
  },
  ar: {
    hello: "مرحبا أيوب",
    morning: "صباح الخير!",
  },
};

const HomeHeader = () => {
  const router = useRouter();
  const { language, isDarkMode } = useSettings();
  const t = labels[language];

  const cardBg = isDarkMode ? "bg-[#1e293b]" : "bg-white";
  const textPrimary = isDarkMode ? "text-white" : "text-gray-900";
  const textSecondary = isDarkMode ? "text-gray-300" : "text-gray-500";
  const iconBg = isDarkMode ? "bg-[#334155]" : "bg-[#f3f3f3]";
  const iconColor = isDarkMode ? "#e2e8f0" : "#111827";

  return (
    <View className={`mx-3 mt-2 flex-row items-center justify-between rounded-2xl px-3 py-2 ${cardBg}`}>
      <View className="flex-row items-center">
        <Image
          source={{ uri: "https://i.pravatar.cc/150?img=12" }}
          className="h-12 w-12 rounded-full"
        />
        <View className="ml-3">
          <Text className={`text-xs ${textSecondary}`}>{t.hello}</Text>
          <Text className={`text-base font-bold ${textPrimary}`}>{t.morning}</Text>
        </View>
      </View>

      <View className="flex-row items-center gap-2">
        <TouchableOpacity className={`h-10 w-10 items-center justify-center rounded-xl ${iconBg}`}>
          <Ionicons name="notifications-outline" size={20} color={iconColor} />
        </TouchableOpacity>
        <TouchableOpacity
          className={`h-10 w-10 items-center justify-center rounded-xl ${iconBg}`}
          onPress={() => router.push("/(tabs)/cart" as never)}
        >
          <Ionicons name="bag-handle-outline" size={20} color={iconColor} />
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default HomeHeader;
