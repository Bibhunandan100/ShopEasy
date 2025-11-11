import React from 'react';
import {View, Text, FlatList, Button} from 'react-native';
import {useCart} from '../store/CartContext';


export default function CartScreen() {
const {items, removeFromCart, clearCart} = useCart();


const total = items.reduce((s, it) => s + it.price, 0);


return (
<View style={{flex:1, padding:16}}>
<Text style={{fontSize:18}}>Your Cart ({items.length})</Text>
<FlatList
data={items}
keyExtractor={i => i.id}
renderItem={({item}) => (
<View style={{flexDirection:'row', justifyContent:'space-between', paddingVertical:8}}>
<Text>{item.title} - ₹{item.price.toFixed(2)}</Text>
<Button title="Remove" onPress={() => removeFromCart(item.id)} />
</View>
)}
/>
<View style={{marginTop:12}}>
<Text style={{fontSize:16}}>Total: ₹{total.toFixed(2)}</Text>
<Button title="Clear Cart" onPress={clearCart} />
</View>
</View>
);
}