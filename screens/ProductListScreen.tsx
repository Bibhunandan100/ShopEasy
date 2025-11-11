import React from 'react';
import {View, Text, FlatList, Button, StyleSheet, TouchableOpacity} from 'react-native';
import {useCart, Product} from '../store/CartContext';
import {useAuth} from '../store/AuthContext';


const DUMMY: Product[] = [
{id: '1', title: 'T-shirt', price: 19.99, barcode: '1234567890'},
{id: '2', title: 'Sneakers', price: 59.99, barcode: '5555555555'},
{id: '3', title: 'Cap', price: 9.99, barcode: '9999999999'},
];


export default function ProductListScreen({navigation}: any) {
const {addToCart} = useCart();
const {signOut} = useAuth();


return (
<View style={{flex:1}}>
<View style={styles.header}>
<Text style={{fontSize:20}}>Products</Text>
<View style={{flexDirection:'row'}}>
<Button title="Cart" onPress={() => navigation.navigate('Cart')} />
<Button title="Scanner" onPress={() => navigation.navigate('Scanner')} />
<Button title="Logout" onPress={signOut} />
</View>
</View>


<FlatList
data={DUMMY}
keyExtractor={i => i.id}
renderItem={({item}) => (
<View style={styles.item}>
<View>
<Text>{item.title}</Text>
<Text>₹{item.price.toFixed(2)}</Text>
</View>
<TouchableOpacity onPress={() => addToCart(item)} style={styles.addBtn}>
<Text>Add</Text>
</TouchableOpacity>
</View>
)}
/>
</View>
);
}


const styles = StyleSheet.create({
header: {padding:12, flexDirection:'row', justifyContent:'space-between', alignItems:'center'},
item: {padding:12, borderBottomWidth:1, flexDirection:'row', justifyContent:'space-between', alignItems:'center'},
addBtn: {padding:8, borderWidth:1, borderRadius:6}
});