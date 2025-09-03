"use client";
import Image from "next/image";
import { useState } from "react";

export default function Home() {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const correct_code: string = "Rb2#8462014";
    const secondary_code: number = 3254;
    const getUserCode = () =>{
      const inputElement = document.getElementById("field") as HTMLInputElement;
      return inputElement.value;
    }
    const user_code: string | null | number = getUserCode();
    if (user_code === correct_code) 
      window.location.href += "/solved";
    else if (parseInt(user_code) === secondary_code)
      window.location.href += "/secondary";
  };

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        minHeight: "100vh",
      }}
    >
      <form
        onSubmit={handleSubmit}
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "2rem",
        }}
      >
        <label
          htmlFor="username"
          id="label"
          style={{
            transform: "scale(1.25)",
            fontSize: "1.25rem",
            marginBottom: "0.5rem",
          }}
        >
          CODE:
        </label>
        <input
          id="field"
          type="text"
          placeholder="Enter your code"
          style={{
            transform: "scale(1.25)",
            fontSize: "1.25rem",
            padding: "0.5em 1em",
          }}
        />
        <button
          type="submit"
          id="button"
          style={{
            transform: "scale(1.25)",
            fontSize: "1.25rem",
            padding: "0.5em 1em",
          }}
        >
          CHECK
        </button>
      </form>
    </div>
  );
}