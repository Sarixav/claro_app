import { Tabs } from "expo-router";
import React from "react";
import { Image, Text, View } from "react-native";
import "react-native-url-polyfill/auto";
import { DoubleAppBar } from "../../src/components/ui/DoubleAppBar";
const ACTIVE_ICON = "#21A99B";
const INACTIVE_ICON = "#90D4CD";
const ACTIVE_TEXT = "#3F3F46";
const INACTIVE_TEXT = "#8C8C94";
const BACKGROUND = "#f7fcfb";

function TabIcon({
  icon,
  focused,
}: {
  icon: any;
  focused: boolean;
}) {
  return (
    <View
      style={{
        backgroundColor: focused ? "rgba(16, 245, 218, 0.07)" : "transparent",
        borderRadius: 20,
        padding: 8,
        shadowColor: focused ? "#90d4cd15" : "transparent",
        shadowOpacity: focused ? 0.5 : 0,
        shadowRadius: focused ? 10 : 0,
        shadowOffset: { width: 0, height: 0 },
        elevation: focused ? 6 : 0,
      }}
    >
      <Image
        source={icon}
        style={{
          width: 24,
          height: 24,
          tintColor: focused ? ACTIVE_ICON : INACTIVE_ICON,
        }}
        resizeMode="contain"
      />
    </View>
  );
}

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        header: () => <DoubleAppBar />,
        tabBarStyle: {
          height: 105,
          paddingTop: 10,
          paddingBottom: 12,
          backgroundColor: BACKGROUND,
          borderTopWidth: 0,
        },
        tabBarItemStyle: {
          paddingVertical: 2,
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Inicio",
          tabBarIcon: ({ focused }) => (
            <TabIcon
              icon={require("../../assets/images/Icon_inicio.png")}
              focused={focused}
            />
          ),
          tabBarLabel: ({ focused }) => (
            <Text
              numberOfLines={1}
              ellipsizeMode="tail"
              style={{
                fontSize: 10,
                fontWeight: "500",
                marginTop: 2,
                color: focused ? ACTIVE_TEXT : INACTIVE_TEXT,
              }}
            >
              Inicio
            </Text>
          ),
        }}
      />

      <Tabs.Screen
        name="money"
        options={{
          title: "Mi dinero",
          tabBarIcon: ({ focused }) => (
            <TabIcon
              icon={require("../../assets/images/icon_midinero.png")}
              focused={focused}
            />
          ),
          tabBarLabel: ({ focused }) => (
            <Text
              numberOfLines={1}
              ellipsizeMode="tail"
              style={{
                fontSize: 10,
                fontWeight: "500",
                marginTop: 2,
                color: focused ? ACTIVE_TEXT : INACTIVE_TEXT,
              }}
            >
              Mi dinero
            </Text>
          ),
        }}
      />

      <Tabs.Screen
        name="tasks"
        options={{
          title: "Tareas",
          tabBarIcon: ({ focused }) => (
            <TabIcon
              icon={require("../../assets/images/icono_tareas.png")}
              focused={focused}
            />
          ),
          tabBarLabel: ({ focused }) => (
            <Text
              numberOfLines={1}
              ellipsizeMode="tail"
              style={{
                fontSize: 10,
                fontWeight: "500",
                marginTop: 2,
                color: focused ? ACTIVE_TEXT : INACTIVE_TEXT,
              }}
            >
              Tareas
            </Text>
          ),
        }}
      />

      <Tabs.Screen
        name="settings"
        options={{
          title: "Configuración",
          tabBarIcon: ({ focused }) => (
            <TabIcon
              icon={require("../../assets/images/icono_configuracion.png")}
              focused={focused}
            />
          ),
          tabBarLabel: ({ focused }) => (
            <Text
              numberOfLines={1}
              ellipsizeMode="tail"
              style={{
                fontSize: 10,
                fontWeight: "500",
                marginTop: 2,
                color: focused ? ACTIVE_TEXT : INACTIVE_TEXT,
              }}
            >
              Ajustes
            </Text>
          ),
        }}
      />

      <Tabs.Screen
        name="profile"
        options={{
          title: "Perfil",
          tabBarIcon: ({ focused }) => (
            <TabIcon
              icon={require("../../assets/images/icono_perfil.png")}
              focused={focused}
            />
          ),
          tabBarLabel: ({ focused }) => (
            <Text
              numberOfLines={1}
              ellipsizeMode="tail"
              style={{
                fontSize: 10,
                fontWeight: "500",
                marginTop: 2,
                color: focused ? ACTIVE_TEXT : INACTIVE_TEXT,
              }}
            >
              Perfil
            </Text>
          ),
        }}
      />
    </Tabs>
  );
}