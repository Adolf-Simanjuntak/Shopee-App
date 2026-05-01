import { View, Text, StyleSheet, Image, TouchableOpacity, ScrollView } from 'react-native';
import { shopeeProducts } from '../../components/index';
import { useState } from 'react';

export default function DashboardScreen() {
  const [successMessage, setSuccessMessage] = useState('');

  return (
    <ScrollView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.iconPlaceholder}>
          <Text style={styles.iconPlaceholderText}>🛍️</Text>
        </View>
        <Text style={styles.headerTitle}>SHOPEE STORE</Text>
      </View>

      {/* Grid Product */}
      <View style={styles.gridContainer}>
        {shopeeProducts.map((item) => (
          <View key={item.id} style={styles.box}>
            <Image
              source={{ uri: item.imageUrl }}
              style={styles.productImage}
              resizeMode="cover"
            />
            <View style={styles.infoContainer}>
              <Text style={styles.priceText}>{item.price}</Text>
              <Text style={styles.discountText}>{item.discount} OFF</Text>
              <Text style={styles.productName} numberOfLines={1}>
                {item.name}
              </Text>
              <TouchableOpacity
                style={styles.addButton}
                onPress={() => setSuccessMessage(`🛒 ${item.name} ADDED TO CART!`)}
              >
                <Text style={styles.addButtonText}>ADD</Text>
              </TouchableOpacity>
            </View>
          </View>
        ))}
      </View>

      {/* Success Message */}
      {successMessage ? (
        <View style={styles.successContainer}>
          <Text style={styles.successMessage}>{successMessage}</Text>
        </View>
      ) : null}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#fff5f0",
    flex: 1,
  },
  header: {
    justifyContent: "center",
    alignItems: "center",
    flexDirection: "row",
    padding: 15,
    backgroundColor: "#ffffff",
    borderBottomWidth: 1,
    borderColor: "#ee4d2d",
    marginTop: 30,
  },
  iconPlaceholder: {
    width: 30,
    height: 30,
    backgroundColor: "#ee4d2d",
    borderRadius: 15,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
  },
  headerTitle: {
    color: "#ee4d2d",
    fontSize: 18,
    fontWeight: "bold",
  },
  gridContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    padding: 10,
  },
  box: {
    width: "25%", // 2 kolom yang rapi
    height: 200,   // Tinggi tetap
    borderRadius: 8,
    backgroundColor: "#ffffff",
    marginBottom: 10,
    elevation: 3,
    overflow: 'hidden',
  },
  productImage: {
    width: "100%",
    height: 100, // Memberikan tinggi tetap pada gambar agar muncul
  },
  infoContainer: {
    padding: 5,
  },
  priceText: {
    color: '#ee4d2d',
    fontWeight: 'bold',
    fontSize: 12,
  },
  discountText: {
    color: '#888',
    fontSize: 10,
    marginBottom: 4,
  },
  productName: {
    fontSize: 10,
    marginBottom: 8,
  },
  addButton: {
    backgroundColor: '#ee4d2d',
    borderRadius: 5,
    padding: 5,
    alignItems: 'center',
  },
  addButtonText: {
    color: '#ffffff',
    fontSize: 10,
    fontWeight: 'bold',
  },
  successContainer: {
    position: 'absolute',
    bottom: 20,
    left: 20,
    right: 20,
    backgroundColor: '#333',
    padding: 15,
    borderRadius: 10,
  },
  successMessage: {
    color: '#fff',
    textAlign: 'center',
  },
});