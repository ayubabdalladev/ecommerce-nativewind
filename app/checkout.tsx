import React from "react";
import { useRouter } from "expo-router";
import { Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useCart } from "./context/CartContext";

const SHIPPING = 8;

const CheckoutScreen = () => {
  const router = useRouter();
  const { subtotal, itemCount, clearCart } = useCart();

  const total = subtotal + SHIPPING;

  return (
    <SafeAreaView className="flex-1 bg-white px-4 py-3">
      <Text className="text-2xl font-extrabold text-gray-900">Checkout</Text>
      <Text className="mt-1 text-gray-500">Review your order summary</Text>

      <View className="mt-6 rounded-2xl border border-gray-100 bg-[#fafafa] p-4">
        <View className="mb-3 flex-row items-center justify-between">
          <Text className="text-gray-500">Items</Text>
          <Text className="font-semibold text-gray-900">{itemCount}</Text>
        </View>

        <View className="mb-3 flex-row items-center justify-between">
          <Text className="text-gray-500">Subtotal</Text>
          <Text className="font-semibold text-gray-900">${subtotal.toFixed(2)}</Text>
        </View>

        <View className="mb-3 flex-row items-center justify-between">
          <Text className="text-gray-500">Shipping</Text>
          <Text className="font-semibold text-gray-900">${SHIPPING.toFixed(2)}</Text>
        </View>

        <View className="h-px bg-gray-200" />

        <View className="mt-3 flex-row items-center justify-between">
          <Text className="text-lg font-bold text-gray-900">Total</Text>
          <Text className="text-2xl font-black text-gray-900">
            ${total.toFixed(2)}
          </Text>
        </View>
      </View>

      <TouchableOpacity
        className="mt-6 items-center rounded-2xl bg-black py-4"
        onPress={() => {
          clearCart();
          router.replace("/(tabs)/index" as never);
        }}
      >
        <Text className="text-base font-semibold text-white">Place Order</Text>
      </TouchableOpacity>

      <TouchableOpacity
        className="mt-3 items-center rounded-2xl border border-gray-200 py-4"
        onPress={() => router.back()}
      >
        <Text className="text-base font-semibold text-gray-700">Back To Cart</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
};

export default CheckoutScreen;
