import {useState, useEffect} from "react";
import { ItemList } from "../itemList/itemList";

export const ItemListContainer = ({Bienvenida}) =>{

    const[products, setProducts] = useState([])

    useEffect(()=>{

        fetch("/data/products.json")
        .then((res)=>{
            if (!res.ok){
                throw new Error("Hubo un problema al buscar el producto");     
            }
            return res.json();
        })
        .then((data)=>{
            setProducts(data);
        })
        .catch((err)=>{
            console.log(err);
        });
    },[]);

    return (

        <section>
            <h1>{Bienvenida}</h1>

            <ItemList lista={products}/>
        </section>
    );
   
};
            