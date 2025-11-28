import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import Navigation from './AppNavigator'
// import {LoginScreen} from './LoginScreen'
import LoginScreen from './components/LoginScreen';
import HomeScreen from './components/HomeScreen';
import RecordScreen from './components/RecordScreen';
import VideoRecorder from './components/test';

export default function App() {
  return (
    <Navigation/>
    // <HomeScreen/>  
    // <RecordScreen/>
    // <VideoRecorder/>
    

  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
