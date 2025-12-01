import { StatusBar } from 'expo-status-bar';
import { StyleSheet, View } from 'react-native';
import { SummaryScreen } from './src/screens/SummaryScreen';
import { colors } from './src/constants/colors';

export default function App() {
  return (
    <View style={styles.container}>
      <StatusBar style="auto" />
      <SummaryScreen />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
});
