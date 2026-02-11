import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { Image, Switch, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { AppLanguage, useSettings } from "../context/SettingsContext";

const labels = {
  en: {
    profile: "Profile",
    userName: "Ayub",
    userRole: "Premium Member",
    language: "Language",
    english: "English",
    arabic: "Arabic",
    darkMode: "Dark Mode",
    notifications: "Notifications",
    address: "Address Book",
    help: "Help Center",
    logout: "Logout",
  },
  ar: {
    profile: "الملف الشخصي",
    userName: "أيوب",
    userRole: "عضو مميز",
    language: "اللغة",
    english: "الإنجليزية",
    arabic: "العربية",
    darkMode: "الوضع الداكن",
    notifications: "الإشعارات",
    address: "العناوين",
    help: "مركز المساعدة",
    logout: "تسجيل الخروج",
  },
};

const Profile = () => {
  const { language, isDarkMode, setLanguage, toggleDarkMode } = useSettings();
  const t = labels[language];

  const pageBg = isDarkMode ? "bg-[#0f172a]" : "bg-[#f7f7f7]";
  const cardBg = isDarkMode ? "bg-[#1e293b]" : "bg-white";
  const textPrimary = isDarkMode ? "text-white" : "text-gray-900";
  const textSecondary = isDarkMode ? "text-gray-300" : "text-gray-500";
  const rowBg = isDarkMode ? "bg-[#334155]" : "bg-[#f3f3f3]";

  const renderMenuRow = (
    icon: React.ComponentProps<typeof Ionicons>["name"],
    label: string,
  ) => (
    <TouchableOpacity
      className={`mb-2 flex-row items-center justify-between rounded-2xl px-3 py-3 ${rowBg}`}
      activeOpacity={0.85}
    >
      <View className="flex-row items-center">
        <Ionicons
          name={icon}
          size={18}
          color={isDarkMode ? "#e2e8f0" : "#111827"}
        />
        <Text className={`ml-3 text-[15px] font-semibold ${textPrimary}`}>
          {label}
        </Text>
      </View>
      <Ionicons
        name="chevron-forward"
        size={18}
        color={isDarkMode ? "#cbd5e1" : "#6b7280"}
      />
    </TouchableOpacity>
  );

  return (
    <SafeAreaView className={`flex-1 ${pageBg}`}>
      <View className="px-3 pt-2">
        <Text className={`text-2xl font-extrabold ${textPrimary}`}>
          {t.profile}
        </Text>
      </View>

      <View className={`mx-3 mt-3 rounded-3xl px-4 py-4 ${cardBg}`}>
        <View className="flex-row items-center">
          <Image
            source={{ uri: "https://i.pravatar.cc/200?img=12" }}
            className="h-16 w-16 rounded-full"
          />
          <View className="ml-3">
            <Text className={`text-lg font-bold ${textPrimary}`}>{t.userName}</Text>
            <Text className={`text-sm ${textSecondary}`}>{t.userRole}</Text>
          </View>
        </View>

        <View className="mt-5">
          <Text className={`mb-2 text-sm font-semibold ${textSecondary}`}>
            {t.language}
          </Text>
          <View className="flex-row">
            <TouchableOpacity
              className={`mr-2 rounded-full px-4 py-2 ${
                language === "en" ? "bg-black" : rowBg
              }`}
              onPress={() => setLanguage("en")}
            >
              <Text
                className={`font-semibold ${
                  language === "en"
                    ? "text-white"
                    : isDarkMode
                      ? "text-gray-100"
                      : "text-gray-700"
                }`}
              >
                {t.english}
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              className={`rounded-full px-4 py-2 ${
                language === "ar" ? "bg-black" : rowBg
              }`}
              onPress={() => setLanguage("ar" as AppLanguage)}
            >
              <Text
                className={`font-semibold ${
                  language === "ar"
                    ? "text-white"
                    : isDarkMode
                      ? "text-gray-100"
                      : "text-gray-700"
                }`}
              >
                {t.arabic}
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        <View
          className={`mt-4 flex-row items-center justify-between rounded-2xl px-3 py-3 ${rowBg}`}
        >
          <View className="flex-row items-center">
            <Ionicons
              name="moon-outline"
              size={18}
              color={isDarkMode ? "#e2e8f0" : "#111827"}
            />
            <Text className={`ml-3 text-[15px] font-semibold ${textPrimary}`}>
              {t.darkMode}
            </Text>
          </View>
          <Switch
            value={isDarkMode}
            onValueChange={toggleDarkMode}
            trackColor={{ false: "#cbd5e1", true: "#111827" }}
            thumbColor={isDarkMode ? "#f8fafc" : "#f9fafb"}
          />
        </View>
      </View>

      <View className="mx-3 mt-4">
        {renderMenuRow("notifications-outline", t.notifications)}
        {renderMenuRow("location-outline", t.address)}
        {renderMenuRow("help-circle-outline", t.help)}
        {renderMenuRow("log-out-outline", t.logout)}
      </View>
    </SafeAreaView>
  );
};

export default Profile;
