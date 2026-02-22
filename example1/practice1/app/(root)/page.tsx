import Image from "next/image";
import Hello from "../components/hello";

export default function Home() {
  console.log('im server component');
  
  return (
    <>
      <h1> Welcome to my world</h1>
            <Hello />
    </>
  );
}
