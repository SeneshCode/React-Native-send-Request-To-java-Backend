import { useEffect, useState } from "react";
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
import {
  ALERT_TYPE,
  AlertNotificationRoot,
  Dialog,
  Toast,
} from "react-native-alert-notification";

const PUBLIC_URL = "https://8d110171a2df.ngrok-free.app/WebApplication2/";

export default function App() {
  const [image, setImage] = useState<string | null>(null);
  const [fullname, setFullname] = useState("");
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [selectedCity, setSelectedCity] = useState<number|"">("");
  const [cities, setCities] = useState<{ id: number; name: string }[]>([]);

  // const cities = ["Colombo", "Anuradhapura", "Gampaha", "Mathara", "Kalutara"];

  const pickImage = async () => {
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ["images", "videos"],
      allowsEditing: true,
      aspect: [1, 1],
      quality: 1,
    });

    if (!result.canceled) {
      setImage(result.assets[0].uri);
    }
  };

  const submitData = async () => {
    if (
      !fullname ||
      !username ||
      !email ||
      !password ||
      !confirmPassword ||
      image == null ||
      !selectedCity
    ) {
      Dialog.show({
        type: ALERT_TYPE.WARNING,
        title: "Warning",
        textBody: "Please fill required data",
        button: "ok",
        closeOnOverlayTap: false,
      });
      return;
    }
    let formData = new FormData();
    formData.append("fullName", fullname);
    formData.append("username", username);
    formData.append("email", email);
    formData.append("password", fullname);
    formData.append("confirmPassword", confirmPassword);
    formData.append("city", String(selectedCity));
    if (image) {
      formData.append("profileImage", {
        uri: image,
        type: "image/jpeg",
        name: "profile.jpg",
      } as any);
    }

    const response = await fetch(PUBLIC_URL + "ManageUser", {
      method: "POST",
      headers: {
        "Content-Type": "multipart/form-data",
      },
      body: formData,
    });
    if (response.ok) {
      Toast.show({
        type: ALERT_TYPE.SUCCESS,
        title: "Success",
        textBody: "Congrats! Account created successfully",
      });
    }
  };

  const loadCities = async () => {
    const response = await fetch(PUBLIC_URL + "ManageCity");
    if (response.ok) {
      const json = await response.json();
      setCities(json);
    } else {
      console.error("City data loading failed!");
    }
  };

  useEffect(() => {
    loadCities();
  }, []);

  const goBack = () => {
    Toast.show({
      type: ALERT_TYPE.DANGER,
      title: "Error",
      textBody: "Congrats! this is toast notification error",
    });
  };

  return (
    <AlertNotificationRoot>
      <SafeAreaView style={styles.safeArea}>
        <ScrollView contentContainerStyle={styles.container}>
          {/* Header */}
          <View style={styles.header}>
            <Text style={styles.title}>Create Account</Text>
            <Text style={styles.subtitle}>
              Fill in the information below to create your account.
            </Text>
          </View>

          {/* Profile Image Picker */}
          <View style={styles.imageContainer}>
            <Pressable style={styles.imgButton} onPress={pickImage}>
              {image ? (
                <Image source={{ uri: image }} style={styles.imgTag} />
              ) : (
                <View style={styles.placeholder}>
                  <Text style={styles.placeholderText}>Upload Photo</Text>
                </View>
              )}
            </Pressable>
            <Text style={styles.hintText}>Tap to select a profile picture</Text>
          </View>

          {/* Form */}
          <View style={styles.form}>
            <Text style={styles.label}>Full Name</Text>
            <TextInput
              style={styles.input}
              placeholder="Enter your full name"
              value={fullname}
              onChangeText={setFullname}
            />

            <Text style={styles.label}>Username</Text>
            <TextInput
              style={styles.input}
              placeholder="Enter your username"
              value={username}
              onChangeText={setUsername}
            />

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

            <Text style={styles.label}>Confirm Password</Text>
            <TextInput
              style={styles.input}
              placeholder="Re-enter your password"
              secureTextEntry
              value={confirmPassword}
              onChangeText={setConfirmPassword}
            />

            <Text style={styles.label}>City</Text>
            <View style={styles.pickerContainer}>
              <Picker
                selectedValue={selectedCity}
                style={styles.picker}
                onValueChange={(itemValue) => setSelectedCity(itemValue)}
              >
                <Picker.Item label="Select your city" value={""} />
                {cities.map((city, index) => (
                  <Picker.Item value={city.id} key={index} label={city.name} />
                ))}
              </Picker>
            </View>
          </View>
          <View style={styles.buttonContainer}>
            <Pressable style={styles.createAccountButton} onPress={submitData}>
              <Text style={styles.createAccountText}>Create Account</Text>
            </Pressable>
            <Pressable onPress={goBack} style={styles.goBackButton}>
              <Text style={styles.goBackText}>Go Back</Text>
            </Pressable>
          </View>
        </ScrollView>
      </SafeAreaView>
    </AlertNotificationRoot>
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
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 20,
    gap: 10,
  },
  goBackButton: {
    flex: 1,
    backgroundColor: "#0257f4ff",
    paddingVertical: 15,
    borderRadius: 8,
  },
  goBackText: {
    color: "white",
    textAlign: "center",
    fontSize: 15,
    fontWeight: "bold",
  },
  createAccountButton: {
    flex: 1,
    backgroundColor: "#0a9b30ff",
    paddingVertical: 15,
    borderRadius: 8,
  },
  createAccountText: {
    color: "white",
    textAlign: "center",
    fontSize: 15,
    fontWeight: "bold",
  },
});
