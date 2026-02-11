import React from "react";
import { ScrollView, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { categories } from "../../data";
import HomeHeader from "../components/HomeHeader";
import Productcard from "../components/Productcard";
import Sarch from "../components/Sarch";
import { useSettings } from "../context/SettingsContext";

const index = () => {
  const { language, isDarkMode } = useSettings();
  const [selectedCategory, setSelectedCategory] = React.useState(
    categories[0].id,
  );

  const categoryLabels: Record<string, { en: string; ar: string }> = {
    all: { en: "All", ar: "الكل" },
    men: { en: "Men", ar: "رجال" },
    women: { en: "Women", ar: "نساء" },
    girls: { en: "Girls", ar: "بنات" },
    boys: { en: "Boys", ar: "أولاد" },
    new: { en: "New", ar: "جديد" },
  };

  const pageBg = isDarkMode ? "bg-[#0f172a]" : "bg-white";

  return (
    <SafeAreaView className={`flex-1 ${pageBg}`}>
      <HomeHeader />
      <Sarch />

      <View className="mt-4">
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ paddingHorizontal: 12 }}
        >
          {categories.map((item, idx) => (
            <TouchableOpacity
              key={item.id}
              className={`mr-2 rounded-full px-5 py-2 ${
                selectedCategory === item.id ? "bg-black" : "bg-[#f3f3f3]"
              }`}
              onPress={() => setSelectedCategory(item.id)}
            >
              <Text
                className={`text-sm font-semibold ${
                  selectedCategory === item.id
                    ? "text-white"
                    : isDarkMode
                      ? "text-gray-200"
                      : "text-gray-700"
                }`}
              >
                {categoryLabels[item.id]?.[language] ?? item.name}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>
      <Productcard />
    </SafeAreaView>
  );
};

export default index;
