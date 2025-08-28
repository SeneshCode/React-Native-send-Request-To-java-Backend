import { useState } from "react";
import {
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import * as ImagePicker from "expo-image-picker";
import { Picker } from "@react-native-picker/picker";

export default function Login() {
  const [image, setImage] = useState<string | null>(null);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");


  const pickImage = async () => {
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ["images", "videos"],
      allowsEditing: true,
      aspect: [1, 1],
      quality: 1,
    });

    if (!result.canceled) {
      setImage(result.assets[0].uri);
    } else {
      setImage(null);
    }
  };

  const submitData = async () => {};

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.container}>
        {/* Header */}

        <View style={{padding:10,height:70,width:70, backgroundColor:"#0257f4ff",justifyContent:"center",alignItems:"center",borderRadius:100  }}>
          <Text style={{ color:"white",fontSize:20,fontWeight:"bold" }}>Hello</Text>
        </View>

        <View style={styles.header}>
          <Text style={styles.title}>Log in to your Account</Text>
          <Text style={styles.subtitle}>
            Fill in the information below to login your account.
          </Text>
        </View>

        {/* Form */}
        <View style={styles.form}>

          <Text style={styles.label}>Email</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter your email"
            keyboardType="email-address"
            autoCapitalize="none"
            value={email}
            onChangeText={setEmail}
          />

          <Text style={styles.label}>Password</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter your password"
            secureTextEntry
            value={password}
            onChangeText={setPassword}
            autoFocus
          />

         
        </View>
        <View style={styles.buttonContainer}>
          <Pressable style={styles.createAccountButton} onPress={submitData}>
            <Text style={styles.createAccountText}>Log In</Text>
          </Pressable>
          <Pressable style={styles.goBackButton}>
            <Text style={styles.goBackText}>Go Back</Text>
          </Pressable>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#f9f9f9",
  },
  container: {
    padding: 20,
    alignItems: "center",
    flexDirection:"column",

  },
  header: {
    marginBottom: 40,
    alignItems: "center",
  },
  title: {
    fontSize: 24,
    fontWeight: "700",
    color: "#333",
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 14,
    color: "#666",
    textAlign: "center",
    lineHeight: 20,
  },
  imageContainer: {
    alignItems: "center",
  },
  imgButton: {
    borderRadius: 100,
    overflow: "hidden",
    width: 150,
    height: 150,
    borderWidth: 2,
    borderColor: "#ccc",
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#eee",
  },
  imgTag: {
    width: "100%",
    height: "100%",
  },
  placeholder: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  placeholderText: {
    color: "#888",
    fontSize: 16,
  },
  hintText: {
    marginTop: 10,
    fontSize: 12,
    color: "#888",
  },
  form: {
    width: "100%",
    marginTop: 20,
  },
  label: {
    fontSize: 14,
    fontWeight: "600",
    color: "#444",
    marginBottom: 6,
  },
  input: {
    width: "100%",
    height: 50,
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 10,
    paddingHorizontal: 15,
    marginBottom: 20,
    backgroundColor: "#fff",
    fontSize: 16,
  },
  pickerContainer: {
    borderWidth: 1,
    borderColor: "#ccc",
    backgroundColor: "#fff",
    borderRadius: 10,
    paddingHorizontal: 10,
    color: "#444",
    tintColor: "#444",
  },
  picker: {
    height: 50,
  },
  buttonContainer: {
    width:"100%",
    flexDirection: "column",
    marginTop:15,
    gap:15
  },
  goBackButton:{
    width:"100%",
    borderWidth:1,
    borderColor: '#0257f4ff',
    paddingVertical: 15,
    borderRadius:8,
  },
  goBackText:{
    color:"#0257f4ff",
    textAlign:'center',
    fontSize:15,
    fontWeight:"bold"
  },
  createAccountButton:{
    backgroundColor: '#0257f4ff',
    paddingVertical: 15,
    borderRadius:8,
  },
  createAccountText:{
    color:"white",
    textAlign:'center',
    fontSize:15,
    fontWeight:"bold"
  }
});
