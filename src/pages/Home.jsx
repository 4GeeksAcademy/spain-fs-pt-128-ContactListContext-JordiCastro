import { useEffect } from "react";
import rigoImageUrl from "../assets/img/rigo-baby.jpg";
import useGlobalReducer from "../hooks/useGlobalReducer.jsx";
import { getContacts } from "../services/APIServices.js";
import { ContactCard } from "../components/ContactCard.jsx";

export const Home = () => {

  const {store, dispatch} =useGlobalReducer()

  useEffect(()=>{
	getContacts(dispatch)
  },[])

  console.log(store.contacts);
  

	return (
		<div className="container mt-5">
			{
				store.contacts.map((contact, index) => 
					< ContactCard contact={contact} key={index} />
				)
			}
		</div>
	);
}; 