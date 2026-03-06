"use client";
import React, { useActionState } from "react";
import { ContactType } from "../_types/contact";
import { FiTrash2 } from "react-icons/fi";

//for cleaner code
type DeleteButtonProps = {
  contact?: ContactType;
  action: (prevState: any, formData: FormData) => Promise<any>;
};
const DeleteButton = ({ action, contact }: DeleteButtonProps) => {
  //when using useActionState,you should need the prevState
  const [state, formAction] = useActionState(action, null);
  //formAction special fun attach to <form action={formAction}>|| connnect form to server action
  return (
    <form  action={formAction}>
      <input type="hidden" name="id" value={contact?._id} />
      <button
        type="submit"
        className=" flex items-center gap-2 px-3 py-1 border border-red-300 rounded-md hover:bg-red-100 text-red-700 cursor-pointer"
        onClick={(e) => {
          if (!window.confirm("Are you sure to delete this content?")) {
            e.preventDefault();
          }
        }}
      >
        <FiTrash2 className="text-red-500 text-lg" />
        Delete
      </button>
    </form>
  );
};

export default DeleteButton;
