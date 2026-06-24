import Image from "next/image";
// import ButtonComponent from "../components/buttonCompunent";
import ButtonStaeComponent from "../components/button-state-component";

export default function Home() {
  return (
    <div className="grid place-content-center h-screen">
        <div className="text-3xl bg-green-100 content-center ">Welcome to React with next jsx!!</div>
        <ButtonStaeComponent/>
    </div>
  );
}