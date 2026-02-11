import React from "react";
import { useLocalSearchParams, useRouter } from "expo-router";
import { Image, ScrollView, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { products } from "../../data";
import { useCart } from "../context/CartContext";

const ProductDetails = () => {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const { addToCart } = useCart();

  const product = products.find((item) => item.id === id);

  if (!product) {
    return (
      <SafeAreaView className="flex-1 items-center justify-center bg-white px-6">
        <Text className="text-lg font-bold text-gray-900">Product not found</Text>
        <TouchableOpacity
          className="mt-4 rounded-full bg-black px-5 py-2"
          onPress={() => router.back()}
        >
          <Text className="font-semibold text-white">Go Back</Text>
        </TouchableOpacity>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView className="flex-1 bg-white">
      <View className="px-3 py-2">
        <TouchableOpacity
          onPress={() => router.back()}
          className="h-10 w-10 items-center justify-center rounded-xl bg-[#f3f3f3]"
        >
          <Ionicons name="chevron-back" size={20} color="#111827" />
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 24 }}>
        <Image source={{ uri: product.image }} className="mx-3 h-80 rounded-2xl" resizeMode="cover" />

        <View className="px-4 pt-4">
          <Text className="text-2xl font-extrabold text-gray-900">{product.title}</Text>
          <Text className="mt-2 text-base leading-6 text-gray-600">{product.description}</Text>
          <Text className="mt-4 text-2xl font-black text-gray-900">
            ${product.price.toFixed(2)}
          </Text>

          <TouchableOpacity
            className="mt-5 items-center rounded-2xl bg-black py-4"
            onPress={() => {
              addToCart(product);
              router.push("/(tabs)/cart" as never);
            }}
          >
            <Text className="text-base font-semibold text-white">Add To Cart</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default ProductDetails;
