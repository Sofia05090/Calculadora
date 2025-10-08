import { useState } from "react";
import Button from "./boton";



const Contador = () =>{


    const [contador, setContador] = useState(0);
    const [contador2] = useState(0);

    function ImputNumber (num) {
        setContador(parseInt(contador.toString() + num.toString()));
    }

    function Sumar (num){

        setContador (0);
    }

    function Aumentar(){
        setContador(contador + 1);

    }

    function Disminuir(){
        setContador(contador - 1);
    }
     
    

    return(
        <div>
            <label>Contador.{contador}</label>
            <br/>
            <button onClick={Aumentar}>Aumentar</button>
            <button onClick={Disminuir}>Disminuir</button><br/>
            <br/>
            <Button onClick={() => ImputNumber(1)}>1</Button>
            <Button onClick={() => ImputNumber(2)}>2</Button>
            <Button onClick={() => ImputNumber(3)}>3</Button>
            <button onClick={Sumar}>+</button><br/>
            <Button onClick={() => ImputNumber(4)}>4</Button>
            <Button onClick={() => ImputNumber(5)}>5</Button>
            <Button onClick={() => ImputNumber(6)}>6</Button><br/>
            <Button onClick={() => ImputNumber(7)}>7</Button>
            <Button onClick={() => ImputNumber(8)}>8</Button>
            <Button onClick={() => ImputNumber(9)}>9</Button><br/>
            <Button onClick={() => ImputNumber(0)}>0</Button>
        </div>
);
};

export default Contador;