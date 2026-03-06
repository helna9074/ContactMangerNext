"use client";
import React, { useActionState, useEffect } from "react";
import { ContactType } from "../_types/contact";
import { useRouter } from "next/navigation";
type ContactFormProps = {
  contact?: ContactType;
  action: (prevState: any, formData: FormData) => Promise<any>;
};
const ContactForm = ({ action, contact }: ContactFormProps) => {
   const router=useRouter();
  const [state, formAction] = useActionState(action, null);
 
  useEffect(() => {
    if(state?.success)
      router.push('/contact')
  },[state,router])
  return (
    <form action={formAction} className="space-y-4">
      <div>
        <input type="hidden" name="id" value={contact?._id}/>
        <label
          htmlFor="name"
          className="block text-sm font-medium text-gray-700"
        >
          Name
        </label>
        <input
          className="mt-1 block w-full rounded-md border-gray-300 shadow-sm  focus:border-blue-500 focus:ring-blue-500 sm:text-sm p-2"
          type="text"
          name="name"
          placeholder="Enter you email"
          defaultValue={contact?.name||""}
          required
        />
      </div>
      <div className="mt-3">
        <label htmlFor="email" className="block text-sm font-medium text-gray-700">
          Email
        </label>
        <input
          className="mt-1 block w-full rounded-md border-gray-300 shadow-sm  focus:border-blue-500 focus:ring-blue-500 sm:text-sm p-2"
          type="email"
          name="email"
           defaultValue={contact?.email||""}
          placeholder="Enter your password"
          required
        />
      </div>
      {state?.error&&(
        <div className="text-red-500 text-sm">{state.error}</div>
      )}
      <button
        type="submit"
        className=" flex justify-center py-2 px-4 border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
      >
        Save Contact
      </button>
    </form>
  );
};

export default ContactForm;
