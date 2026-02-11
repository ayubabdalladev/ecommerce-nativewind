import { Tabs } from "expo-router";
import React from "react";
import { View } from "react-native";
import { Ionicons } from "@expo/vector-icons";

const _layout = () => {
  return (
    
      <Tabs>
        <Tabs.Screen name="index" options={{ title: "Home", tabBarIcon: ({ color }) => <Ionicons name="home-outline" size={24} color={color} /> }} />
        <Tabs.Screen name="cart" options={{ title: "Cart", tabBarIcon: ({ color }) => <Ionicons name="cart-outline" size={24} color={color} /> }} />
        <Tabs.Screen name="profile" options={{ title: "Profile", tabBarIcon: ({ color }) => <Ionicons name="person-outline" size={24} color={color} /> }} />
      </Tabs>
    
  );
};

export default _layout;
