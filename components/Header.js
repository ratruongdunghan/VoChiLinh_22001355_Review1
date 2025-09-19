import { useState } from "react";
import {
  Image,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
function Header() {
  const [searchQuery, setSearchQuery] = useState("");

  return (
    <View>
      <View style={styles.headerContainer}>
        <View style={styles.header}>
          <View style={styles.searchBox}>
            <Image
              source={require("../assets/anh01.png")}
              style={styles.searchIcon}
            />
            <TextInput
              style={styles.searchInput}
              placeholder="Search"
              value={searchQuery}
              onChangeText={() => setSearchQuery}
            />
          </View>
          <View style={styles.logoBackground}>
            <Image
              source={require("../assets/anh02.png")}
              style={styles.logoIcon}
            />
          </View>
        </View>
      </View>
      <View style={styles.bannerContainer}>
        <Image source={require("../assets/anh03.png")} style={styles.banner} />
        <View style={styles.bannerContent}>
          <Text style={styles.bannerTitle}>Free Consul</Text>
          <Text style={styles.bannerText}>
            Feel free to consult with one of our experient doctors for
            personalized advice.
          </Text>
          <TouchableOpacity style={styles.roundButton}></TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#fff",
  },
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
  headerContainer: {
    padding: 20,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  searchBox: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    marginLeft: 10,
    padding: 10,
    borderRadius: 10,
    borderWidth: 1,
    backgroundColor: "#fff",
    borderColor: "#aaa",
  },
  searchIcon: {
    width: 20,
    height: 20,
  },
  searchInput: {
    flex: 1,
    marginLeft: 10,
    backgroundColor: "transparent",
  },
  logoBackground: {
    alignItems: "center",
    justifyContent: "center",
    width: 30,
    height: 30,
    marginLeft: 15,
    borderRadius: 25,
    backgroundColor: "#007bff",
  },
  logoIcon: {
    width: 18,
    height: 18,
  },
  bannerContainer: {
    position: "relative",
    width: "100%",
    marginBottom: 10,
  },
  banner: {
    width: "100%",
    // height: "100%",
    resizeMode: "cover",
  },
  bannerContent: {
    position: "absolute",
    bottom: 10,
    left: 20,
  },
  bannerTitle: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
    textAlign: "left",
  },
  bannerText: {
    color: "#fff",
    fontSize: 12,
    marginVertical: 5,
  },
  roundButton: {
    position: "absolute",
    bottom: 10,
    right: -100,
    width: 40,
    height: 40,
    borderRadius: 999,
    backgroundColor: "#007bff",
    alignItems: "center",
    justifyContent: "center",
    elevation: 5,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    color: "#fff",
  },
});
export default Header;