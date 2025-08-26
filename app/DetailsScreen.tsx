import { useRouter } from "expo-router";
import React, { useState } from "react";
import { Pressable, Text, View } from "react-native";
type Data = {
  id: number;
  name: string;
  phone: string;
  email: string;
};
const DetaisScreen = (data: Data) => {
  const router = useRouter();
  const [fav, isFav] = useState(false);

  return (
    <View
      style={{
        display: "flex",
        flexDirection: "row",
        justifyContent: "space-between",
      }}
    >
      <View>
        <Text>{data.name}</Text>
        <Text>{data.phone}</Text>
        <Text>{data.email}</Text>
      </View>
      <View>
        <Pressable onPress={() => isFav(!fav)}>toogle fav</Pressable>
      </View>

      {/* <Text>
                {data.isFav}
            </Text> */}
      {/* <Pressable onPress={() => 
          }>
            Go back
          </Pressable> */}
    </View>
  );
};

export default DetaisScreen;
