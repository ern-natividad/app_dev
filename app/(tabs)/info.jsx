import { StyleSheet, ScrollView, Text, View } from 'react-native'
import ThemedText from "../../components/ThemedText"
import ThemedView from "../../components/ThemedView"
import Spacer from "../../components/Spacer"
import { Ionicons } from '@expo/vector-icons'

const Info = () => {
  const primaryTextColor = '#FFFFFF'
  const secondaryTextColor = '#B0B0B0'
  const accentColor = '#FF9800' // Gold/Orange color from the icon

  return (
    <ThemedView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        
        {/* App Title/Icon Block */}
        <View style={styles.appHeader}>
          <Ionicons name="fitness-sharp" size={48} color={accentColor} />
          <Text style={[styles.appName, { color: primaryTextColor }]}>
            FitLife
          </Text>
        </View>

        {/* About the App Section */}
        <Text style={[styles.sectionHeading, { color: primaryTextColor }]}>
          About the App
        </Text>
        <Text style={[styles.paragraph, { color: secondaryTextColor }]}>
          <Text style={[styles.appNameBold, { color: accentColor }]}>FitLife</Text> is a full-featured fitness companion designed 
          to help you **plan**, **track**, and **achieve** your workout goals. Whether you’re a beginner or 
          an experienced athlete, the app assists you in creating structured workout plans, 
          monitoring your progress, and staying motivated through personalized routines and 
          visual tracking. This was developed as a mini-project for our App Dev course.
        </Text>

        <Spacer height={20} />

        {/* Purpose Section */}
        <Text style={[styles.sectionHeading, { color: primaryTextColor }]}>
          Purpose
        </Text>
        <Text style={[styles.paragraph, { color: secondaryTextColor }]}>
          This app was created to provide an accessible and interactive way to improve fitness 
          routines. It empowers users to stay consistent, understand their progress, and 
          maintain motivation throughout their fitness journey.
        </Text>

        <Spacer height={20} />

        {/* About the Developers Section */}
        <Text style={[styles.sectionHeading, { color: primaryTextColor }]}>
          The Developers
        </Text>
        <View style={styles.developerList}>
          <Text style={[styles.developerItem, { color: primaryTextColor }]}>
            <Text style={{ color: accentColor }}>•</Text> **Claire Tuble** — Team Leader
          </Text>
          <Text style={[styles.developerItem, { color: primaryTextColor }]}>
            <Text style={{ color: accentColor }}>•</Text> Mark Osumo — Developer
          </Text>
          <Text style={[styles.developerItem, { color: primaryTextColor }]}>
            <Text style={{ color: accentColor }}>•</Text> Errn Natividad — Developer
          </Text>
          <Text style={[styles.developerItem, { color: primaryTextColor }]}>
            <Text style={{ color: accentColor }}>•</Text> Terrence Bernabe — Developer
          </Text>
          <Text style={[styles.developerItem, { color: primaryTextColor }]}>
            <Text style={{ color: accentColor }}>•</Text> Mitzie Rammos — Developer
          </Text>
        </View>
        <Spacer height={40} />

      </ScrollView>
    </ThemedView>
  )
}

export default Info

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 20,
    // Assuming ThemedView provides the dark background color from the image
  },
  scrollContainer: {
    paddingTop: 30,
    paddingBottom: 20,
  },
  appHeader: {
    alignItems: 'center',
    marginBottom: 30,
  },
  appName: {
    fontSize: 28,
    fontWeight: '900',
    marginTop: 5,
  },
  sectionHeading: {
    fontWeight: 'bold',
    fontSize: 22,
    marginBottom: 10,
    marginTop: 20,
  },
  appNameBold: {
    fontWeight: 'bold',
  },
  paragraph: {
    fontSize: 16,
    lineHeight: 24,
    textAlign: 'left',
  },
  developerList: {
    paddingLeft: 10,
  },
  developerItem: {
    fontSize: 16,
    lineHeight: 28,
  },
})