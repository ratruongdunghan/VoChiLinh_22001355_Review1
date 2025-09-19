import {
  FlatList,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

function Footer() {
  return (
    <View style={styles.bottomNav}>
      <TouchableOpacity style={styles.navItem}>
        <Image source={require("../assets/anh09.png")} style={styles.navIcon} />
        <Text style={styles.navLabel}>Home</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.navItem}>
        <Image source={require("../assets/anh10.png")} style={styles.navIcon} />
        <Text style={styles.navLabel}>Explore</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.navItem}>
        <Image source={require("../assets/anh11.png")} style={styles.navIcon} />
        <Text style={styles.navLabel}>Cart</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.navItem}>
        <Image source={require("../assets/anh12.png")} style={styles.navIcon} />
        <Text style={styles.navLabel}>Hospital</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.navItem}>
        <Image source={require("../assets/anh13.png")} style={styles.navIcon} />
        <Text style={styles.navLabel}>Support</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.navItem}>
        <Image source={require("../assets/anh14.png")} style={styles.navIcon} />
        <Text style={styles.navLabel}>Profile</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  bottomNav: {
    flexDirection: "row",
    justifyContent: "space-between",
    padding: 20,
  },
  navItem: {
    alignItems: "center",
  },
  navIcon: {
    width: 20,
    height: 20,
  },
  navLabel: {
    color: "#000",
    fontSize: 10,
    marginTop: 6,
  },
});

export default Footer;