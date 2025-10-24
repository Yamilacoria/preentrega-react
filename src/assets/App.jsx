import {BrowserRouter, Routes, Route} from "react-router-dom";
import {Nav} from "./components/Nav/Nav";
import "./App.css";
import {Header} from "./components/Header/Header";
import {Footer} from "./components/Footer/Footer";
import { ItemListContainer } from "../components/itemListContainer/itemListContainer";
import { ItemDetailContainer } from "../components/ItemDetailContainer/ItemDetailContainer";

function App() {
    
    return (

        <>
            <BrowserRouter>
             <CartProvider>
              <div>
                 <Header/>
                      <Nav/>
                        <Routes>
                          <Route path="/" element={<ItemListContainer titulo = {"Bienvenidos a nuestra cafeteria"}/>}/>
                          <Route path="/detail/:id" element={<ItemDetailContainer />} />
                        </Routes>

                        <Footer/>
               </div> 
             </CartProvider>              
            </BrowserRouter>
        </>
    );
}
export default App;