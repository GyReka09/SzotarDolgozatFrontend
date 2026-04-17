import react,{useState} from "react";
function Word({word}){
    const [value, setValue] = useState();
    const [result, setResult] = useState();
    const click= () =>{
        if(value === word.hungarian){
            setResult("Helyes");
        }else{
            setResult("Helytelen");
        }
    }
return(<div>
    <label htmlFor="">{word.english}</label>
    <input  type="text" />
    <button onClick = {click}>Ellenőrzés</button>
    <div>{result}</div>

</div>)

}export default Word;