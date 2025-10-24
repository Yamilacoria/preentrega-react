import {Item} from "../Item/Item";
import {useCartContext} from "../../context/CartContext/useCartContext";

export const ItemDestail = ({detail}) => {

    const {addItem} = useCartContext();

    return (

         <Item {...detail}>
             <button>Enviar producto al carrito</button>
         </Item> 
    );
};