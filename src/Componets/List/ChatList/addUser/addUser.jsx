import { arrayUnion, collection, doc, getDocs, query, serverTimestamp, setDoc, updateDoc, where } from 'firebase/firestore';
import './addUser.css'
import { db } from '../../../../Library/Firebase';
import { useState } from 'react';
import { useUserStore } from '../../../../Library/UserStore';

const AddUser = () => {
  const [user,setUser]=useState(null);

  const {currentUser} =useUserStore();

  const handleSearch = async (e) => {
  e.preventDefault();

  const formData = new FormData(e.target);
  const username = formData.get("username");

  try {
    const userRef = collection(db, "users");

    // Create a query against the collection.
    const q = query(userRef, where("username", "==", username));

    const querySnapShot=await getDocs(q);

    if(!querySnapShot.empty){
      setUser(querySnapShot.docs[0].data());

    }


  } catch (err) {

    console.log(err)
  }
};
  
  const handleAdd=async ()=>{

  const chatRef=collection(db,"chats");
  const UserChatRef=collection(db,"userchats");

    try{

      const newChatRef=doc(chatRef);

      await setDoc(newChatRef,{
        createdAt:serverTimestamp(),
        messages:[]
      });

      await updateDoc(doc(UserChatRef,user.id),{
        chats:arrayUnion({
          chatId:newChatRef.id,
          lastMessage:"",
          receiverId:currentUser.id,
          updatedAt:Date.now(),
        }),
      });

      await updateDoc(doc(UserChatRef,currentUser.id),{
      chats:arrayUnion({
          chatId:newChatRef.id,
          lastMessage:"",
          receiverId:user.id,
          updatedAt:Date.now(),
        }),
      });


    }catch(err){
      console.log(err);
    }
  }

  return (
    <div className='addUser'>
        <form onSubmit={handleSearch}>
          <input type="text" placeholder='Username' name='username' />
          <button>Search</button>
        </form>
        {user && (<div className="user">
            <div className="detail">
                <img src={user.avatar ||"./avatar.png" }alt="" />
                <span>{user.username}</span>
            </div>
            <button onClick={handleAdd}>Add User</button>
        </div>)}
    </div>
  );
};

export default AddUser