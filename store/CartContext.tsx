import React, {createContext, useContext, useState} from 'react';


export type Product = {id: string; title: string; price: number; barcode?: string};


type CartContextType = {
items: Product[];
addToCart: (p: Product) => void;
removeFromCart: (id: string) => void;
clearCart: () => void;
};


const CartContext = createContext<CartContextType>({} as CartContextType);
export const useCart = () => useContext(CartContext);


export const CartProvider: React.FC<{children: React.ReactNode}> = ({children}) => {
const [items, setItems] = useState<Product[]>([]);


const addToCart = (p: Product) => setItems(prev => [...prev, p]);
const removeFromCart = (id: string) => setItems(prev => prev.filter(i => i.id !== id));
const clearCart = () => setItems([]);


return (
<CartContext.Provider value={{items, addToCart, removeFromCart, clearCart}}>
{children}
</CartContext.Provider>
);
};