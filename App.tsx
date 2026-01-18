/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import React from 'react';
import { StatusBar, StyleSheet, useColorScheme, View, Text, Image, ScrollView, TextInput} from 'react-native';
import {
  SafeAreaProvider,
  useSafeAreaInsets,
  SafeAreaView
} from 'react-native-safe-area-context';

function App() {
  const isDarkMode = useColorScheme() === 'dark';

  return (
    <SafeAreaProvider>
      <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
      <SafeAreaView style={styles.container}>
        <AppContent />
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

function AppContent() {
  const safeAreaInsets = useSafeAreaInsets();
	return (
		<ScrollView>
			<Text>Some text</Text>
			<View>
				<Text>Some more text</Text>
				<Image
					source={{
						uri: 'https://reactnative.dev/docs/assets/p_cat2.png',
					}}
					style={{ width: 200, height: 200 }}
				/>
			</View>
			<TextInput
				style={{
					height: 40,
					borderColor: 'gray',
					borderWidth: 1
				}}
				defaultValue="You can type in me5"
			/>
			</ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

export default App;