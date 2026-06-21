"use client";
import { Suspense } from "react";
import Image from "next/image";
import moneyimg from "@/assets/img/moneyimg.png";
import Footer from "@/components/Footer";
import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";

function MoneyShareOutputContent() {
  const router = useRouter();
  //Collect query parameters from the URL
  const searchParams = useSearchParams ();
  const moneyShare = searchParams.get("moneyShare");
  const people = searchParams.get("people");
  const money = searchParams.get("money");


  return (
    <div className="flex flex-col items-center w-full justify-center">
      <h1 className="text-2xl font-bold m-8 text-center text-blue-600">
        American Share แชร์เงินช่วยกัน
      </h1>

      <h2 className="text-xl font-bold text-center text-blue-500">
        (ป้อนข้อมูลเพื่อคำนวณการแชร์เงิน)
      </h2>

      <Image src={moneyimg} alt="Money" width={150} height={150} />

      <div className="mt-10 w-3/5 px-10 border border-gray-300 rounded-lg py-8">
        {/* Input fields for money sharing calculation */}
        <p className="text-lg font-medium text-gray-700 mb-2 text-center">จำนวนเงินที่ป้อน: {money} บาท</p>
        <p className="text-lg font-medium text-gray-700 mb-2 text-center">จำนวนคนที่ป้อน: {people} คน</p>
        <p className="text-lg font-medium text-gray-700 mb-2 text-center">เงินที่ต้องแชร์กัน: {moneyShare} บาท</p>

        <button onClick={() => router.back()} className=" bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded mx-auto block mt-4">
          ย้อนกลับ
        </button>
      </div>
      {/* Footer */}
      <Footer />
    </div>
  );
}

export default function Page() {
  return (
    <Suspense fallback={<div className="p-6 text-center">Loading...</div>}>
      <MoneyShareOutputContent />
    </Suspense>
  );
}