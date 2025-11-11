import React, {useEffect, useState} from 'react';
import {View, Text, Button, Alert} from 'react-native';
import {BarCodeScanner} from 'expo-barcode-scanner';
import {useCart} from '../store/CartContext';


export default function BarcodeScannerScreen({navigation}: any) {
const [hasPermission, setHasPermission] = useState<boolean | null>(null);
const [scanned, setScanned] = useState(false);
const {addToCart} = useCart();


useEffect(() => {
(async () => {
const {status} = await BarCodeScanner.requestPermissionsAsync();
setHasPermission(status === 'granted');
})();
}, []);


const handleBarCodeScanned = ({type, data}: any) => {
setScanned(true);
Alert.alert('Barcode scanned', `Type: ${type}\nData: ${data}`);
// Try to match with a product — using DUMMY mapping
const found = {
'1234567890': {id: '1', title: 'T-shirt', price: 19.99},
'5555555555': {id: '2', title: 'Sneakers', price: 59.99},
'9999999999': {id: '3', title: 'Cap', price: 9.99},
} as any;


const p = found[data];
if (p) {
addToCart(p);
Alert.alert('Added to cart', p.title);
navigation.navigate('Cart');
}
};


if (hasPermission === null) return <Text>Requesting camera permission...</Text>;
if (hasPermission === false) return <Text>No access to camera</Text>;


return (
<View style={{flex:1}}>
<BarCodeScanner
onBarCodeScanned={scanned ? undefined : handleBarCodeScanned}
style={{flex:1}}
/>
{scanned && <Button title={'Tap to Scan Again'} onPress={() => setScanned(false)} />}
</View>
);
}