import React from 'react';
import { View, Text, StyleSheet, ScrollView, ImageBackground } from 'react-native';
import Colors from '../theme/Colors';
import CustomButton from './CustomButton';
import FooterNavigation from './FooterNavigation';
import StatsCard from './StatsCard';
import TopStudentsCard from './TopStudentsCard';
import UpcomingTestCard from './UpcomingTestCard';
import { useApp } from "../AppContext";
// import UpcomingTestCard from './CustomButton';


const topStudents = [
  { name: "Alice", rank: 1 },
  { name: "Bob", rank: 2 },
  { name: "Charlie", rank: 3 },
];





export default function HomeScreen({ navigation }) {
  const {name,video_count,challenge_count}=useApp() 
  const stats = [
  { label: "Tests Taken", value: video_count, icon: "document-text-outline" },
  { label: "Avg Score", value: "85%", icon: "stats-chart-outline" },
  { label: "Completed Challenges", value: challenge_count, icon: "checkmark-done-outline" },
  { label: "Current Rank", value: 2, icon: "trophy-outline" },
];
  return (

    <View style={styles.container}>
      <ScrollView contentContainerStyle={{ paddingTop: 50 }}>

        {/* Welcome */}
        <Text style={styles.welcome}>Welcome {name}</Text>
        <Text style={styles.subtitle}>Ready to test your skills?</Text>

        {/* Stats */}
        <View style={styles.statsContainer}>
          {stats.map((stat, index) => (
            <StatsCard key={index} label={stat.label} value={stat.value} icon={stat.icon} />
          ))}
        </View>

        {/* Illustration */}
        <View style={styles.illustrationBlock}>
          <ImageBackground
            source={require('../assets/illustration2.jpg')}
            style={styles.imageBackground}
            imageStyle={{ borderRadius: 12 }}
            resizeMode="cover"
          >
            <CustomButton style={styles.start_btn} title="Start Tests" onPress={() => navigation.navigate("Record")} />
          </ImageBackground>
        </View>



        {/* Top Students */}
        <View style={styles.topStudentsWrapper}>
          <Text style={styles.sectionTitle}>Top Students</Text>
          <TopStudentsCard students={topStudents} />
        </View>

      </ScrollView>

      {/* Footer */}
      <FooterNavigation navigation={navigation} active="Home" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  welcome: { color: Colors.primary, fontSize: 28, fontWeight: 'bold', textAlign: 'center', marginTop: 20 },
  subtitle: { color: Colors.text, fontSize: 16, textAlign: 'center', marginBottom: 20 },
  statsContainer: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', marginHorizontal: 20 },
  illustrationBlock: { marginHorizontal: 20, marginBottom: 20 },
  imageBackground: { height: 180, justifyContent: 'center', alignItems: 'center' },
  upcomingBlock: { marginBottom: 20, marginLeft: 20 },
  sectionTitle: { color: Colors.primary, fontSize: 20, fontWeight: 'bold', marginBottom: 10 },
  topStudentsWrapper: { marginHorizontal: 20, marginBottom: 20 },
  

});
