import { useState, useEffect } from "react";
import useGlobalReducer from "../hooks/useGlobalReducer.jsx";
import { addContact, editContact } from "../services/APIServices.js";
import { useNavigate, useParams } from "react-router-dom";

export const Form = () => {

    const { id } = useParams()

    const navigate = useNavigate()

    const [contact, setContact] = useState({
        name: "",
        phone: "",
        email: "",
        address: ""
    })
    console.log(contact);

    const [isEditing, setIsEditing] = useState(false)

    const { store, dispatch } = useGlobalReducer()


    const [showAlert, setShowAlert] = useState(false)

    const handleImputsChange = (e) => {
        setContact({
            ...contact,
            [e.target.name]: e.target.value
        })
    }

    const handleSubmit = (e) => {
        //Previene el envio del formulario
        e.preventDefault();

        if (!contact.name || !contact.email || !contact.phone || !contact.address) {
            setShowAlert(true);
            setTimeout(() => setShowAlert(fase), 2000);
            return;
        }
        if (isEditing) {
            editContact(dispatch, contact, navigate)
        } else {
            addContact(dispatch, contact, navigate)
        }

    }

    const contactToEdit = () => {
        const contactFinded = store.contacts.find(contact => contact.id === Number(id))
        setContact(contactFinded)
    }

    useEffect(() => {
        if (id) {
            setIsEditing(true)
            contactToEdit()
            console.log("Estoy editando");
            
        } else {
            setIsEditing(false)
            console.log("Estoy creando");
        }
    }, [])

    return (
        <div className="container mt-5">
            <form onSubmit={handleSubmit}>
                {showAlert && (
                    <div className="alert alert-danger" role="alert">
                        Todos los campos son obligatorios
                    </div>
                )}
                <input
                    type="text"
                    className="form-control mb-2"
                    placeholder="Name"
                    name="name"
                    value={contact.name}
                    onChange={handleImputsChange}
                />
                <input
                    type="text"
                    className="form-control mb-2"
                    placeholder="Email"
                    name="email"
                    value={contact.email}
                    onChange={handleImputsChange}
                />
                <input
                    type="text"
                    className="form-control mb-2"
                    placeholder="Phone"
                    name="phone"
                    value={contact.phone}
                    onChange={handleImputsChange}
                />
                <input
                    type="text"
                    className="form-control mb-2"
                    placeholder="Address"
                    name="address"
                    value={contact.address}
                    onChange={handleImputsChange}
                />
                <button className="btn btn-success w-100">Salvar datos</button>

            </form>

        </div>
    );
}