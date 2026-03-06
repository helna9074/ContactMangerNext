import React from "react";
import { getSesssion } from "../_lib/session";
import { getContacts} from "../api/contact";
import ContactList from "../_components/ContactList";

const ContactPage =async () => {
  const user = await getSesssion();
  console.log("this is the user data",user)
  if (!user) {
    return (
      <div>
        Please{""}{" "}
        <a href="/login" className="text-blue-600 hover:underline">
          login
        </a>{" "}
        to view contacts
      </div>
    );
  }
  const contacts = await getContacts(user?._id);
  console.log("this is the contact i get ",contacts)
  if (!contacts || contacts.length === 0) 
    return(
  <div>
        Please{""}{" "}
        <a href="/contact/new" className="text-blue-600 hover:underline">
          Add a contact
        </a>{" "}
        to your contact list
      </div>

  )
 return (
  <div>
   <div className="flex justify-between items-center mb-6">
    <h1>Your Contacts</h1>
    <a href="/contact/new" className="text-white p-5 hover:underline bg-blue-600 rounded-sm">Add a contact</a>
    </div>
    <ContactList contacts={contacts}/>
   </div>
 )
};

export default ContactPage;
