export const getContacts = async (dispatch) => {
    const response = await fetch("https://playground.4geeks.com/contact/agendas/jcasib/contacts")
    if (!response.ok) {
        createAgenda()
        return
    }
    const data = await response.json();
    dispatch({type: "set_contacts", payload: data.contacts})
}

export const createAgenda = async () => {
    const response = await fetch("https://playground.4geeks.com/contact/agendas/jcasib", {
        method: 'POST'
    })
    if (!response.ok) {
        console.log("No se ha podido crear la agenda");
        return
    }
}

export const addContact = async (dispatch, contact, navigate) => {
    const response = await fetch("https://playground.4geeks.com/contact/agendas/jcasib/contacts", {
        method: 'POST',
        body: JSON.stringify(contact),
        headers: {
            "Content-Type": "application/json"
        }
    })
    if (!response.ok) {
        console.log("Error al crear el contacto");
        return
    }
    const data = await response.json();
    dispatch({type: "add_contact", payload: data})
    await getContacts(dispatch)
    navigate("/")

}

export const editContact = async (dispatch, contact, navigate) => {
    const response = await fetch(`https://playground.4geeks.com/contact/agendas/jcasib/contacts/${contact.id}`,{
        method: 'PUT',
        body: JSON.stringify(contact),
        headers: {
            "Content-Type": "application/json"
        }
    })
    const data = await response.json()
    await getContacts(dispatch)
    navigate("/")

}

export const deleteContact = async (dispatch, contact) => {
    const response = await fetch(`https://playground.4geeks.com/contact/agendas/jcasib/contacts/${contact.id}`,{
        method: 'DELETE'
    })
    await getContacts(dispatch)
}