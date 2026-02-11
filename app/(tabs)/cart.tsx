import React from "react";
import { useRouter } from "expo-router";
import { FlatList, Image, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useCart } from "../context/CartContext";

const CartScreen = () => {
  const router = useRouter();
  const { cartItems, increaseQty, decreaseQty, subtotal, itemCount } = useCart();

  if (cartItems.length === 0) {
    return (
      <SafeAreaView className="flex-1 items-center justify-center bg-white px-6">
        <Text className="text-2xl font-bold text-gray-900">Your cart is empty</Text>
        <Text className="mt-2 text-center text-gray-500">
          Add products from Home and they will appear here.
        </Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView className="flex-1 bg-white">
      <View className="px-4 pb-3 pt-2">
        <Text className="text-2xl font-extrabold text-gray-900">My Cart</Text>
        <Text className="mt-1 text-gray-500">{itemCount} item(s)</Text>
      </View>

      <FlatList
        data={cartItems}
        keyExtractor={(item) => item.product.id}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingHorizontal: 12, paddingBottom: 190 }}
        renderItem={({ item }) => (
          <View className="mb-3 flex-row rounded-2xl border border-gray-100 bg-white p-2">
            <Image
              source={{ uri: item.product.image }}
              className="h-24 w-24 rounded-xl"
            />

            <View className="ml-3 flex-1 justify-between">
              <Text className="text-base font-bold text-gray-900" numberOfLines={1}>
                {item.product.title}
              </Text>
              <Text className="text-xs text-gray-500" numberOfLines={2}>
                {item.product.description}
              </Text>

              <View className="mt-2 flex-row items-center justify-between">
                <Text className="text-lg font-extrabold text-gray-900">
                  ${(item.product.price * item.quantity).toFixed(2)}
                </Text>

                <View className="flex-row items-center rounded-full bg-[#f3f3f3] px-2 py-1">
                  <TouchableOpacity
                    className="h-7 w-7 items-center justify-center rounded-full bg-white"
                    onPress={() => decreaseQty(item.product.id)}
                  >
                    <Text className="text-base font-bold text-gray-900">-</Text>
                  </TouchableOpacity>
                  <Text className="mx-3 text-sm font-bold text-gray-900">
                    {item.quantity}
                  </Text>
                  <TouchableOpacity
                    className="h-7 w-7 items-center justify-center rounded-full bg-white"
                    onPress={() => increaseQty(item.product.id)}
                  >
                    <Text className="text-base font-bold text-gray-900">+</Text>
                  </TouchableOpacity>
                </View>
              </View>
            </View>
          </View>
        )}
      />

      <View className="absolute bottom-0 left-0 right-0 border-t border-gray-100 bg-white px-4 pb-6 pt-4">
        <View className="mb-4 flex-row items-center justify-between">
          <Text className="text-base font-semibold text-gray-500">Subtotal</Text>
          <Text className="text-2xl font-black text-gray-900">
            ${subtotal.toFixed(2)}
          </Text>
        </View>

        <TouchableOpacity
          className="items-center rounded-2xl bg-black py-4"
          onPress={() => router.push("/checkout" as never)}
        >
          <Text className="text-base font-semibold text-white">Go To Checkout</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

export default CartScreen;
