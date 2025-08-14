import Chat from './Componets/Chat/Chat';
import List from './Componets/List/List';
import Detail from './Componets/Detail/Detail';
import Login from './Componets/Login/Login';
import Notification from './Componets/Notification/Notification';
import { useEffect, useState } from 'react';
import { onAuthStateChanged } from 'firebase/auth';
import { auth } from './Library/Firebase';
import {useUserStore} from './Library/UserStore';
import { useChatStore } from './Library/ChatStore';


const App = () => {

  const {currentUser,isLoading,fetchUserinfo}= useUserStore();
  const {chatId}= useChatStore();
  //const {toggleDetail}= useChatStore();
  const [showDetail, setShowDetail] = useState(false);


  useEffect(()=>{

    const unSub=onAuthStateChanged(auth,(user)=>{
     fetchUserinfo(user?.uid);
    });

    return()=>{
      unSub();
    }
  },[fetchUserinfo]);

  console.log(currentUser);

  if(isLoading) return <div className='loading'>Loading...</div>
  return (
    <div className='container'>
      {
        currentUser ? ( 
          <>
      <List/>
      {chatId &&<Chat toggleDetail={() => setShowDetail(prev=>!prev)} />}
      {chatId && showDetail &&<Detail/>}
      </>
        ) : (
          <Login/>
        )}
        <Notification/>

    </div>
  )
}

export default App;