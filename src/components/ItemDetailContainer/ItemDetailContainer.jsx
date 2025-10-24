import {ItemDetail} from "../ItemDetail/ItemDetail";
import {useEffect, useState} from "react";
import {useParams} from "react-router-dom";

export const ItemDetailContainer =() => {
    const[detail, setDetail] = useState({});
    const{id} = useParams();

    useEffect(() => {

        fetch("/data/product.json")
            .then((res) =>{
                 if(!res.ok){
                    throw new Error("No se encontro el producto");
                  }
                  return res.json();
            })
        .then((data) =>{

            const found = data.find(prod => prod.id === id)
            if (found){

                setDetail(found);}
            else{
                    throw new Error("No se encontro el producto");
                      
            }
        })
        .catch(() =>{});
    }, [id]);

    return(

        <main>
            {Object.keys(detail).length ? (
                <ItemDetail detail={detail}/>
            ) :(
                <p>cargando productos</p>
            )}
        </main>
    );
};