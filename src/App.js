
import './App.css';
import { httpClient } from './api/axios';
import {useState, useEffect} from 'react';
import Category from './components/Category';
import Word from './components/Word';

function App() {
  const [wordList, setWordList] = useState();
  const [categories, setCategories] = useState();
  const [loading, setLoading] = useState(false);
  const getWords = async() => {
    setLoading(true);
    try{
      const {data} =await httpClient.get('/words');
      setWordList(data);
    }catch{
      console.error("ÜREEEEES");
    }finally{
      setLoading(false);
    }
  }
  const filterByC = async (event)=>{
   setLoading(true);
    try{
      const {data} =await httpClient.get(`/words/${event.target.value}`);
      if(event.target.value === "0"){
        await getWords();
        return
      }else{
       setWordList(data);
      } }catch{
      console.error("ÜREEEEES a kategoria");
    }finally{
      setLoading(false);
    }
  }
    const getCategories = async() => {
    setLoading(true);
    try{
      const {data} =await httpClient.get('/categories');
      setWordList(data);
    }catch{
      console.error("ÜREEEEES a kategoria");
    }finally{
      setLoading(false);
    }
  }
  useEffect(()=>{
    getWords();
    getCategories();
  },[]);
  if(loading){
    return<p>Loading....</p>
  }

  return (
   <>
   <Category categories={categories} filter={filterByC}/>
   <div>
   {wordList?.map((word)=>
    (
    <Word word={word}/>))}
   </div>
   </>
  );
}

export default App;
