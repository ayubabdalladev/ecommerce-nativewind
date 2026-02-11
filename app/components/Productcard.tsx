import React from "react";
import { FlatList, Image, Text, TouchableOpacity, View } from "react-native";
import { useRouter } from "expo-router";
import { products } from "../../data";
import { useSettings } from "../context/SettingsContext";

const Productcard = () => {
  const router = useRouter();
  const { language, isDarkMode } = useSettings();

  const cardBg = isDarkMode ? "bg-[#1e293b]" : "bg-white";
  const titleColor = isDarkMode ? "text-white" : "text-gray-900";
  const descColor = isDarkMode ? "text-gray-300" : "text-gray-500";
  const borderColor = isDarkMode ? "border-[#334155]" : "border-gray-100";

  return (
    <FlatList
      data={products}
      className="flex-1"
      keyExtractor={(item) => item.id}
      numColumns={2}
      showsVerticalScrollIndicator={false}
      contentContainerStyle={{ paddingHorizontal: 12, paddingTop: 16, paddingBottom: 28 }}
      columnWrapperStyle={{ justifyContent: "space-between" }}
      renderItem={({ item }) => (
        <TouchableOpacity
          className={`mb-4 w-[48%] rounded-2xl border p-2 ${cardBg} ${borderColor}`}
          activeOpacity={0.85}
          onPress={() => router.push(`/product/${item.id}` as never)}
        >
          <Image source={{ uri: item.image }} className="h-36 w-full rounded-xl" />
          <Text className={`mt-2 text-sm font-bold ${titleColor}`} numberOfLines={1}>
            {item.title}
          </Text>
          <Text className={`mt-1 text-xs ${descColor}`} numberOfLines={2}>
            {item.description}
          </Text>
          <View className="mt-2 flex-row items-center justify-between">
            <Text className={`text-base font-extrabold ${titleColor}`}>
              ${item.price.toFixed(2)}
            </Text>
            <View className="rounded-full bg-black px-3 py-1">
              <Text className="text-xs font-semibold text-white">
                {language === "ar" ? "???" : "View"}
              </Text>
            </View>
          </View>
        </TouchableOpacity>
      )}
    />
  );
};

export default Productcard;