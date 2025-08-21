import { Text, TouchableOpacity, View } from "react-native";
import "react-native-reanimated"; // must be first import

export default function Index() {
  return (
    <View className="flex-1 items-center justify-center bg-gradient-to-b from-gray-100 to-gray-300 px-4">
      <View className="p-6 bg-white rounded-2xl shadow-lg w-11/12 max-w-md">
        <Text className="text-3xl font-extrabold text-center text-blue-600 mb-4">
          Welcome to NativeWind 🎉
        </Text>
        <Text className="text-base text-gray-700 text-center mb-6">
          Build beautiful React Native apps with Tailwind CSS classes.
        </Text>

        <TouchableOpacity className="bg-blue-500 py-3 px-6 rounded-xl active:bg-blue-600">
          <Text className="text-white text-lg font-semibold text-center">
            Get Started
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}
