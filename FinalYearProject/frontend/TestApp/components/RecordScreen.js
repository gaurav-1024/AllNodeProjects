// screens/RecordScreen.js
import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Modal,
  Alert,
} from 'react-native';
import { CameraView, useCameraPermissions, useMicrophonePermissions } from 'expo-camera';
import * as FileSystem from 'expo-file-system';
import * as SecureStore from 'expo-secure-store'
import Colors from '../theme/Colors';
import CustomButton from '../components/CustomButton';
import FooterNavigation from '../components/FooterNavigation';
import RecordItem from '../components/RecordItem';
import { useApp } from "../AppContext";

export default function RecordScreen({ navigation }) {
  const [activeTab, setActiveTab] = useState('tests');
  const [recordedTestVideos, setRecordedTestVideos] = useState({});
  const [recordedChallengeVideos, setRecordedChallengeVideos] = useState({});
  const [cameraVisible, setCameraVisible] = useState(false);
  const [currentItem, setCurrentItem] = useState(null);
  const [permission, requestPermission] = useCameraPermissions();
  const [micPermission, requestMicPermission] = useMicrophonePermissions();
  const cameraRef = useRef(null);
  const [isRecording, setIsRecording] = useState(false);
  const [side,setFacing]=useState("back")

  // Show loading while checking permissions
  if (!permission || !micPermission) return <Text>Checking permissions...</Text>;

  // Ask for permissions if not granted
  if (!permission.granted || !micPermission.granted) {
    return (
      <View style={styles.centered}>
        <Text style={styles.permissionText}>
          We need your permission to use the camera and microphone
        </Text>
        <CustomButton
          title="Grant Permissions"
          onPress={async () => {
            await requestPermission();
            await requestMicPermission();
          }}
        />
      </View>
    );
  }

  const tests = [
    { id: '1', name: 'Test 1' },
    { id: '2', name: 'Test 2' },
    { id: '3', name: 'Test 3' },
    { id: '4', name: 'Test 4' },
    { id: '5', name: 'Test 5' },
    { id: '6', name: 'Test 6' },
  ];

  const challenges = [
    { id: '1', name: 'Challenge 1', duration: 10 },
    { id: '2', name: 'Challenge 2', duration: 15 },
    { id: '3', name: 'Challenge 3', duration: 2 },
  ];


  const {video_count, setVideoCount,challenge_count, setChallengeCount}=useApp()

  const startRecording = (item) => {
    setCurrentItem(item);
    setCameraVisible(true);
  };

  const uploadChallengeVideo = async (challengeId, videoUri) => {
    // console.log(challengeId+videoUri)
    try {
      console.log(`📤 Uploading challenge ${challengeId} video...`);
      
      const formData = new FormData();
      formData.append('video', {
        uri: videoUri,
        name: `challenge_${challengeId}_${Date.now()}.mp4`,
        type: 'video/mp4',
      });
      console.log("i am here in challenge")
      let token=await SecureStore.getItemAsync('token')
      console.log("this is challenge token "+token)
      // http://192.168.1.6:2000/user/videos
      const res = await fetch(`http://11.5.107.159:2000/user/challenges/${challengeId}`, {
        method: 'POST',
        body: formData,
        headers: { 
          'Content-Type': 'multipart/form-data',
          "auth":"berarer "+token
        },
      });

      console.log(`📥 Server response status for challenge ${challengeId}:`, res.status);

        let data =await res.json()
      console.log(data)
      if(data.status!="Ok"){
        Alert.alert("Error","login again session expired")
        navigation.navigate("Login")
        return
      }
      
      Alert.alert('Success', 'challenge uploaded');
      setChallengeCount(challenge_count+1)
        // setRecordedTestVideos({}); // Clear recorded videos after successful upload
      // if (res.ok) {
      //   Alert.alert('Success', `Challenge ${challengeId} uploaded successfully!`);
      // } else {
      //   const errorText = await res.text();
      //   console.error('Server error:', errorText);
      //   Alert.alert('Error', `Failed to upload challenge ${challengeId}.`);
      // }
    } catch (error) {
      console.error('❌ Upload error:', error);
      Alert.alert('Error', 'Something went wrong while uploading.');
    }
  };

  const handleRecord = async () => {
    if (cameraRef.current && !isRecording) {
      try {
        setIsRecording(true);
        console.log(`🎥 Starting recording for ${currentItem.name}...`);
        
        const video = activeTab==='tests'?await cameraRef.current.recordAsync():await cameraRef.current.recordAsync({
          maxDuration:currentItem.duration
        });
        
        console.log(`✅ Video recorded for ${currentItem.name}:`, video.uri);
        
        // Check if it's a test or challenge
        if (activeTab === 'tests') {
          // Store test video
          setRecordedTestVideos((prev) => ({ ...prev, [currentItem.id]: video.uri }));
          Alert.alert('Success', `${currentItem.name} recorded successfully!\nURI: ${video.uri}`);
        } else {
          // Store challenge video and upload immediately
          setRecordedChallengeVideos((prev) => ({ ...prev, [currentItem.id]: video.uri }));
          await uploadChallengeVideo(currentItem.id, video.uri);
        }
        
        setCameraVisible(false);
        setIsRecording(false);
      } catch (e) {
        console.error('❌ Recording error:', e);
        setIsRecording(false);
        Alert.alert('Error', 'Failed to record video.');
      }
    }
  };

  const stopRecording = () => {
    if (cameraRef.current && isRecording) {
      console.log('🛑 Stopping recording...');
      cameraRef.current.stopRecording();
      // Note: isRecording will be set to false in handleRecord's completion
    }
  };

  const handleSubmit = async () => {
    try {
      const videoCount = Object.keys(recordedTestVideos).length;
      if (videoCount != 6) {
        Alert.alert('Error', 'please record all test');
        return;
      }

      console.log(`📤 Uploading ${videoCount} test videos...`);
      
      const formData = new FormData();
      
      for (const [id, uri] of Object.entries(recordedTestVideos)) {
        console.log(`Adding test video ${id} to form data:`, uri);
        formData.append('videos', {
          uri: uri,
          name: `video_${id}_${Date.now()}.mp4`,
          type: 'video/mp4',
        });
      }
      let token=await SecureStore.getItemAsync('token')
      const res = await fetch('http://11.5.107.159:2000/user/videos', {
        method: 'POST',
        body: formData,
        headers: { 
          'Content-Type': 'multipart/form-data',
          "auth":"berarer "+token
        },
      });

      console.log('📥 Server response status:', res.status);

      let data =await res.json()
      console.log(data)
      if(data.status!="Ok"){
        Alert.alert("Error","login again session expired")
        // navigation.navigate("Login")
        return
      }
      
        Alert.alert('Success', 'All test videos uploaded successfully!');
        setVideoCount(6)
        setRecordedTestVideos({}); // Clear recorded videos after successful upload
      }
    
    catch (error) {
      console.error('❌ Upload error:', error);
      Alert.alert('Error', 'Something went wrong while uploading.');
    }
  };

  const dataToRender = activeTab === 'tests' ? tests : challenges;

  return (
    <View style={styles.container}>
      {/* Toggle Tabs */}
      <View style={styles.toggleContainer}>
        <TouchableOpacity
          style={[
            styles.toggleButton,
            activeTab === 'tests' && styles.activeToggle,
          ]}
          onPress={() => setActiveTab('tests')}
        >
          <Text
            style={[
              styles.toggleText,
              activeTab === 'tests' && styles.activeText,
            ]}
          >
            Tests
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.toggleButton,
            activeTab === 'challenges' && styles.activeToggle,
          ]}
          onPress={() => setActiveTab('challenges')}
        >
          <Text
            style={[
              styles.toggleText,
              activeTab === 'challenges' && styles.activeText,
            ]}
          >
            Challenges
          </Text>
        </TouchableOpacity>
      </View>

      {/* List */}
      <FlatList
        data={dataToRender}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ paddingBottom: 100 }}
        renderItem={({ item }) => (
          <RecordItem
            item={item}
            isCompleted={
              activeTab === 'tests' 
                ? !!recordedTestVideos[item.id] 
                : !!recordedChallengeVideos[item.id]
            }
            onPress={() => startRecording(item)}
          />
        )}
      />

      {/* Submit Button */}
       {activeTab === 'tests' &&<CustomButton title="Submit All Videos" onPress={handleSubmit} />}

      {/* Camera Modal */}
      <Modal visible={cameraVisible} animationType="slide">
        <CameraView
          style={{ flex: 1 }}
          ref={cameraRef}
          facing={side}
          mode="video"
        />

        <View style={styles.cameraControls}>
          <TouchableOpacity
            onPress={handleRecord}
            style={[styles.controlButton, { backgroundColor: 'red' }]}
            disabled={isRecording}
          >
            <Text style={styles.controlText}>
              {isRecording ? 'Recording...' : 'Start'}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={stopRecording}
            style={[styles.controlButton, { backgroundColor: 'green' }]}
            disabled={!isRecording}
          >
            <Text style={styles.controlText}>Stop</Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => {
              if (isRecording) {
                stopRecording();
              }
              setCameraVisible(false);
            }}
            style={[styles.controlButton, { backgroundColor: 'gray' }]}
          >
            <Text style={styles.controlText}>Close</Text>
          </TouchableOpacity>
        </View>
      </Modal>

      {/* Footer */}
      <FooterNavigation navigation={navigation} active="Record" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background, padding: 20 },
  centered: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  permissionText: { color: Colors.text, marginBottom: 10, textAlign: 'center' },
  toggleContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 16,
  },
  toggleButton: {
    paddingVertical: 10,
    paddingHorizontal: 25,
    borderRadius: 20,
    backgroundColor: Colors.inputBackground,
  },
  activeToggle: { backgroundColor: Colors.primary },
  toggleText: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.placeholder,
  },
  activeText: { color: '#fff' },
  cameraControls: {
    position: 'absolute',
    bottom: 30,
    alignSelf: 'center',
    flexDirection: 'row',
    gap: 12,
  },
  controlButton: {
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 30,
  },
  controlText: { color: '#fff', fontWeight: 'bold' },
});