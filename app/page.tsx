import Image from "next/image";
import moneyimg from "@/assets/img/moneyimg.png";
import Link from "next/link";
import Footer from "@/components/Footer";

export default function Page() {
  return (
    <div className="flex flex-col items-center w-full">
      <h1 className="text-2xl font-bold m-8 text-center text-blue-600">
        American Share แชร์เงินช่วยกัน
      </h1>
      <Image src={moneyimg} alt="Money" width={150} height={150} />

      <Link href="/moneyshareinput">
        <button className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded mt-8">
          Go to American Share Calculator

        </button>
      </Link>


      {/* Footer */}
      <Footer />
    </div>
  );
}