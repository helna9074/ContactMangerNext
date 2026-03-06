import Image from "next/image";

export default function Home() {
  return (
   
    <div className="flex flex-col items-center justify-center min-h-screen p-8 pb-5 gap-5 sm:p-20 font-[family-name(--font-geist-sans)]">
       <div className="text-center">
        <h1 className="text-4xl font-bold">Welcom to Contact Manger</h1>
        <p className="mt-2 text-lg text-gray-600">Manage Your contacts easily and efficiently </p>
        <Image src="/contact.png" alt="" width={300} height={300} className="rounded-lg shadow-lg flex mx-auto"/>
        </div>
        {/* <div className="text-center">
        <h1 className="text-4xl font-bold">Welcom to Contact Manger</h1>
        <p className="mt-2 text-lg text-gray-600">Start managing your contant today! </p>
        <Image src="/contact.png" alt="" width={300} height={300} className="rounded-lg shadow-lg flex mx-auto"/>
        </div> */}
      </div>
  );
}
