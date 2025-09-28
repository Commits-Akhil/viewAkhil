"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function CreateAccount() {
    const router = useRouter();
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [email, setEmail] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    
    return (
        <div>Enter Email
            <input 
                type="email" 
                placeholder="email" 
                value={email}
                onChange={(event) => {
                    const emailvalue = event.target.value;
                    console.log(emailvalue);
                    setEmail(emailvalue);
                }}
            />
            <div></div>
            Enter password
            <input 
                type="password" 
                placeholder="password" 
                value={password}
                onChange={(event) => {
                    const passwordvalue = event.target.value;
                    console.log(passwordvalue);
                    setPassword(passwordvalue);
                }}
            />
            <div></div>
            Confirm Password   
            <input 
                type="password" 
                placeholder="confirm password" 
                value={confirmPassword}
                onChange={(event) => {
                    const confirmPasswordValue = event.target.value;
                    console.log(confirmPasswordValue);
                    setConfirmPassword(confirmPasswordValue);
                }}
            />
            <div></div> 
            <button onClick={() => {
                if (password === confirmPassword) {
                    router.push(`/profile?email=${email}&password=${password}`);
                } else {
                    console.log("Passwords do not match");
                }
            }}>Create Account</button>
        </div>
        
    );
}