"use client";
import { signOut } from "next-auth/react";
export default function Logout() { return <button onClick={() => signOut({callbackUrl:"/admin/login"})} className="text-sm text-purple-300 hover:underline">Sign out</button>; }
