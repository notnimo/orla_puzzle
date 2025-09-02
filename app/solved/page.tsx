"use client";
import Image from "next/image";
import { useState } from "react";

export default function Home(){
  return(
     <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        minHeight: "100vh",
      }}
    >
      <div style={{fontSize: "4rem"}}>YOU WON!!🏆🥇</div>
    </div>
  );
}