import { useCallback, useEffect, useMemo, useState } from "react";

import {
  ActivityIndicator,
  FlatList,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import Header from "../components/Header";
import Footer from "../components/Footer";

function Screen_02() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const imgURL = useMemo(
    () => [
      { id: 1, image: require("../assets/anh04.png") },
      { id: 2, image: require("../assets/anh05.png") },
      { id: 3, image: require("../assets/anh07.png") },
      { id: 4, image: require("../assets/anh08.png") },
    ],
    []
  );
  //   useEffect(() => {
  //     const res = fetch("https://jsonplaceholder.typicode.com/users")
  //       .then((res) => res.json())
  //       .then((data) => {
  //         const mergedData = data.map((user, index) => ({
  //           ...user,
  //           image: imgURL[index % imgURL.length].image,
  //           price: "$" + Math.floor(Math.random() * 100),
  //           star: Math.floor(Math.random() * 5) + 1,
  //           description: "Description for " + user.name,
  //         }));
  //         setData(mergedData);
  //       });
  //   }, []);

  // 2. Fetch API được memo hóa bằng useCallback
  const fetchUsers = useCallback(async () => {
    try {
      setLoading(true);
      const response = await fetch(
        "https://jsonplaceholder.typicode.com/users"
      );
      const result = await response.json();

      const mergedData = result.map((user, index) => ({
        ...user,
        image: imgURL[index % imgURL.length].image,
        price: "$" + Math.floor(Math.random() * 100),
        star: Math.floor(Math.random() * 5) + 1,
        description: "Description for " + user.name,
      }));

      setData(mergedData);
    } catch (error) {
      console.error("Error fetching users:", error);
    } finally {
      setLoading(false);
    }
  }, [imgURL]);

  // 3. Chỉ gọi fetch 1 lần khi mount
  useEffect(() => {
    fetchUsers();
  }, [fetchUsers]);

  const renderItem = useCallback(
    ({ item }) => (
      <View style={styles.item}>
        <Image source={item.image} style={styles.image} />
        <Text style={styles.name}>{item.name}</Text>

        <View style={styles.starContainer}>
          <Text style={styles.price}>{item.price}</Text>
          <Text style={styles.star}>⭐ {item.star}</Text>
        </View>
        <Text style={styles.desc}>{item.description}</Text>
        <TouchableOpacity>
          <Text style={styles.more}>Read More+</Text>
        </TouchableOpacity>
      </View>
    ),
    []
  );
  return (
    <View style={styles.safeArea}>
      <Header />
      <View style={styles.titleSection}>
        <View style={styles.subtitleContainer}>
          <Text style={styles.greeting}>helo User</Text>
          <Text style={styles.subtitle}>Screen_02 api</Text>
        </View>
        <TouchableOpacity>
          <Text style={styles.seeAll}>See All</Text>
        </TouchableOpacity>
      </View>

      {loading ? (
        <ActivityIndicator size="large" color="#00b7ff" style={{ flex: 1 }} />
      ) : (
        <FlatList
          data={data}
          renderItem={renderItem}
          keyExtractor={(item) => item.id.toString()}
          numColumns={3}
          contentContainerStyle={styles.flatListContainer}
        />
      )}
      <Footer />
    </View>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#fff",
  },

  titleSection: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginVertical: 15,
    paddingHorizontal: 10,
  },
  subtitleContainer: {
    flex: 1,
    marginRight: 10,
  },
  greeting: {
    color: "#00b7ff",
    fontSize: 20,
    fontWeight: "bold",
  },
  subtitle: {
    fontSize: 14,
    color: "#444",
  },
  seeAll: {
    color: "#00b7ff",
    fontSize: 18,
    fontWeight: "bold",
  },

  flatListContainer: {
    paddingHorizontal: 10,
  },
  // render
  item: {
    flex: 1,
    margin: 6,
    padding: 10,
    borderRadius: 10,
    alignItems: "flex-start",
    backgroundColor: "#f9f9f9",
    maxWidth: "30%",
  },
  image: {
    width: 160,
    height: 100,
    resizeMode: "contain",
    borderRadius: 10,
  },
  name: {
    fontSize: 14,
    fontWeight: "bold",
    marginTop: 5,
  },
  starContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    width: "100%",
    marginTop: 5,
  },
  price: {
    fontSize: 14,
    color: "#00b7ff",
  },
  star: {
    fontSize: 14,
    color: "#ddd384",
  },
  desc: {
    fontSize: 12,
    color: "#444",
    marginVertical: 5,
  },
  more: {
    fontSize: 14,
    color: "#00b7ff",
    marginTop: 5,
  },
});

export default Screen_02;