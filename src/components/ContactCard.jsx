import { Link } from "react-router-dom"
import useGlobalReducer from "../hooks/useGlobalReducer"
import { deleteContact } from "../services/APIServices"

export const ContactCard = ({ contact }) => {
    const { store, dispatch } = useGlobalReducer()
    return (
        <div className="container">
            <div className="contact row border p-2">
                <div className="photo col-md-3">
                    <img className="rounded-circle w-100 h-100" src="https://media.tenor.com/znx_AntI870AAAAM/gorilla-middle-finger.gif" alt="" />
                </div>
                <div className="info col-md-7 my-auto mx-auto">
                    <div className="name fw-bold fs-3">{contact.name}</div>
                    <div className="address"><i className="fa-solid fa-location-dot me-2"></i>{contact.address}</div>
                    <div className="phone"><i className="fa-solid fa-phone me-2"></i>{contact.phone}</div>
                    <div className="email"><i className="fa-solid fa-envelope me-2"></i>{contact.email}</div>
                </div>
                <div className="buttons col-md-2 mt-2">
                    <Link to={`/edit/${contact.id}`}>
                        <button className="btn"><i className="fa-solid fa-pen"></i></button>
                    </Link>
                    <button className="btn"
                        data-bs-toggle="modal"
                        data-bs-target={`#modal-${contact.id}`}
                        aria-label={`Delete ${contact.name}`}><i className="fa-solid fa-trash"></i></button>
                </div>
            </div>

            <div className="modal fade" id={`modal-${contact.id}`} tabIndex="-1" aria-labelledby={`modalLabel-${contact.id}`} aria-hidden="true">
                <div className="modal-dialog">
                    <div className="modal-content" id={`modalLabel-${contact.id}`}>
                        <div className="modal-body">
                            Are you sure you want delete {contact.name} ?
                        </div>
                        <div className="modal-footer">
                            <button type="button" className="btn btn-secondary" data-bs-dismiss="modal">Close</button>
                            <button type="button" className="btn btn-danger" data-bs-dismiss="modal" onClick={() => deleteContact(dispatch, contact)}>Delete</button>
                        </div>
                    </div>
                </div>
            </div>
        </div>

    )
}