"use client";

import React from "react";
import LoginForm from "./LoginForm";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const LoginPage = () => {
  return (
    <div className="min-h-screen flex flex-col bg-gray-100">
      <Header variant="solid" />
      <main className="flex-1 flex flex-col justify-center items-center pt-16">
        <LoginForm />
      </main>
      <Footer />
    </div>
  );
};

export default LoginPage;
