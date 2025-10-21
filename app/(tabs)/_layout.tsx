import { images } from "@/constants/images";
import Ionicons from '@expo/vector-icons/Ionicons';
import { Tabs } from "expo-router";
import React from "react";
import { ImageBackground, Text, View } from "react-native";

const Layout = () => {
  const TabIcon = ({ focused, title, icon }: any) => {
    if (focused) {
      return (
        <ImageBackground
          source={images.highlight}
          className="flex flex-1 flex-row items-center mt-4 justify-center gap-1 w-full h-full min-h-[60px] [&_div:first-child]:!h-full rounded-full min-w-[110px] overflow-hidden"
        >
          <Ionicons name={icon} color={"#151312"} size={20} />
          <Text className="text-sm text-secondary font-semibold">
            {title}
          </Text>
        </ImageBackground>
      );
    }
    return (
      <View className="flex flex-1 mt-3 flex-row items-center justify-center rounded-full">
        <Ionicons name={icon} color={"#A8b5db"} size={18} />
      </View>
    );
  };

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarShowLabel: false,
        tabBarItemStyle: {
          width: "100%",
          height: "100%",
          justifyContent: "center",
          alignItems: "center",

        },
        tabBarStyle: {
          backgroundColor: "#0f0d32",
          borderRadius: 50,
          marginBottom: 36,
          marginHorizontal: 16,
          position:"absolute",
          height:54,
          padding:0,
          borderWidth: 1,
          borderColor: "#0f0d32",
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          tabBarIcon: ({ focused }) => (
            <>
                <TabIcon focused={focused} title="home" icon={"home"} />
            </>
          ),
        }}
      />
      <Tabs.Screen
        name="search"
        options={{
          tabBarIcon: ({ focused }) => (
            <TabIcon focused={focused} title="search" icon={"search"} />
          ),
        }}
      />
      <Tabs.Screen
        name="saved"
        options={{
          tabBarIcon: ({ focused }) => (
            <TabIcon focused={focused} title="saved" icon={"bookmark"} />
          ),
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          tabBarIcon: ({ focused }) => (
            <TabIcon focused={focused} title="profile" icon={"person"} />
          ),
        }}
      />
    </Tabs>
  );
};

export default Layout;
