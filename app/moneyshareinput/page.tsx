"use client";

import Image from "next/image";
import imgmoney from "@/assets/img/moneyimg.png";
import Footer from "@/components/Footer";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function Page() {
  const router = useRouter();

  //state for money sharing calculation
  const [money, setMoney] = useState("");
  const [people, setPeople] = useState("");

  const handleCalcClick = () => {
    if (!money || !people) {
      alert("Input Money and People");
      return;
    }

    const moneyShare = parseFloat(money) / parseFloat(people);
    router.push(`/moneyshareoutput?moneyShare=${moneyShare.toFixed(2)}&people=${people}&money=${money}`);
  };

  return (
    <div className="flex flex-col items-center w-full justify-center">
      <h1 className="text-2xl font-bold m-8 text-center text-blue-600">
        American Share แชร์เงินช่วยกัน
      </h1>

      <h2 className="text-xl font-bold text-center text-blue-500">
        (ป้อนข้อมูลเพื่อคำนวณการแชร์เงิน)
      </h2>

      <Image src={imgmoney} alt="Money" width={150} height={150} />

      <div className="mt-10 w-3/5 px-10 border border-gray-300 rounded-lg py-8">
        {/* Input fields for money sharing calculation */}
        <label className="block mb-2 font-bold text-gray-700">จำนวนเงินรวม:</label>
        <input
          type="number"
          className="w-full p-2 border border-gray-300 rounded mb-4"
          placeholder="ป้อนจำนวนเงินรวม"
          value={money}
          onChange={(e) => setMoney((e.target.value))}
        />

        <label className="block mb-2 font-bold text-gray-700">จำนวนคนที่จะแชร์:</label>
        <input
          type="number"
          className="w-full p-2 border border-gray-300 rounded mb-4"
          placeholder="ป้อนจำนวนคนที่จะแชร์"
          value={people}
          onChange={(e) => setPeople((e.target.value))}
        />
        

        <button onClick={ handleCalcClick } className="w-full bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">
          คำนวณ
        </button>

      </div>
      {/* Footer */}
      <Footer />
    </div>
  );
}