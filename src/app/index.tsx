import { StyleSheet, View, Text, ScrollView, Image, Linking, Pressable } from 'react-native';

export default function Portfolio() {
  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Image
        source={require('./student.jpg')}
        style={styles.avatar}
      />

      <Text style={styles.name}>Krizza Yeke</Text>
      <Text style={styles.subtitle}>3rd Year BSIT Student</Text>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>About Me</Text>
        <Text style={styles.text}>
          Hi! I'm a bit shy at first, but once I get comfortable, I become really
          talkative and open. I'm currently a BSIT student exploring my interest
          in app and web development.
        </Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Interests</Text>
        <Text style={styles.text}>Watching K-dramas • Listening to Music • Playing Video Games</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Contact</Text>
        <Pressable onPress={() => Linking.openURL('mailto:krizzayeke38@gmail.com')}>
          <Text style={styles.link}>krizzayeke38@gmail.com</Text>
        </Pressable>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fbe4ef',
  },
  content: {
    alignItems: 'center',
    paddingTop: 60,
    paddingHorizontal: 24,
    paddingBottom: 40,
  },
  avatar: {
    width: 130,
    height: 130,
    borderRadius: 65,
    marginBottom: 16,
    borderWidth: 3,
    borderColor: '#d6336c',
  },
  name: {
    fontSize: 24,
    fontWeight: '700',
    color: '#4a1942',
  },
  subtitle: {
    fontSize: 15,
    color: '#7a5568',
    marginBottom: 24,
  },
  section: {
    width: '100%',
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#d6336c',
    marginBottom: 6,
  },
  text: {
    fontSize: 14,
    color: '#5c3d4c',
    lineHeight: 20,
  },
  link: {
    fontSize: 14,
    color: '#d6336c',
    fontWeight: '500',
  },
});