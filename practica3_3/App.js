import React, { useState } from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createDrawerNavigator } from "@react-navigation/drawer";
import { GluestackUIProvider, Box } from "@gluestack-ui/themed";
import { config } from "@gluestack-ui/config";
import FormsScreen from "./screens/FormsScreen";
import ProfileScreen from "./screens/ProfileScreen";
import DisplayScreen from "./screens/DisplayScreen";


const Drawer = createDrawerNavigator();

export default function App() {
  const [colorBarra, setColorBarra] = useState("#0a4a75");

  return (
    <GluestackUIProvider config={config}>
      <NavigationContainer> 
        <Drawer.Navigator
          screenOptions={{
            headerStyle: { backgroundColor: colorBarra },
            headerTintColor: "#fff",
            headerTitle: "Luz Aneli Campos González",
          }}
        >
          <Drawer.Screen name="Forms">
            {() => <FormsScreen setColorBarra={setColorBarra} />}
          </Drawer.Screen>

          <Drawer.Screen name="Profile" component={ProfileScreen} />

          <Drawer.Screen name="Display" component={DisplayScreen} />
        </Drawer.Navigator>
      </NavigationContainer>
    </GluestackUIProvider>
  );
}