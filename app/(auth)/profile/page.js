"use client";
import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";

export default function Profile() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const email = searchParams.get('email');
    const password = searchParams.get('password');

    return (
        <div>
            <h1>Profile</h1>
            <p>Email: {email}</p>
            <p>Password: {password}</p>
        </div>
    );
}