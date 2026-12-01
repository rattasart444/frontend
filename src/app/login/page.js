
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Swal from "sweetalert2";

// API สำหรับ Login
const LOGIN_URL = "YOUR_LOGIN_API";

export default function LoginPage() {
  const router = useRouter();

  // เก็บข้อมูล Username และ Password
  const [form, setForm] = useState({
    txt_username: "",
    txt_password: "",
  });

  // สถานะ Loading
  const [isLoading, setIsLoading] = useState(false);

  // รับค่าจาก Input
  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  // ฟังก์ชัน Login
  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      setIsLoading(true);

      const response = await fetch(LOGIN_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          username: form.txt_username,
          password: form.txt_password,
        }),
      });

      const result = await response.json().catch(() => ({}));

      // =================================
      // STATUS 200 : SUCCESS
      // =================================
      if (response.status === 200) {
        if (result.token) {
          localStorage.setItem("token", result.token);
        }

        if (result.user) {
          localStorage.setItem(
            "user",
            JSON.stringify(result.user)
          );
        }

        await Swal.fire({
          icon: "success",
          title: "เข้าสู่ระบบสำเร็จ",
          text: `Status Code: ${response.status}`,
          timer: 1200,
          showConfirmButton: false,
        });

        router.push("/users");
        return;
      }

      // =================================
      // STATUS 400 : BAD REQUEST
      // =================================
      else if (response.status === 400) {
        await Swal.fire({
          icon: "warning",
          title: "ข้อมูลไม่ถูกต้อง",
          text:
            result.message ||
            `กรุณาตรวจสอบข้อมูล (Status: ${response.status})`,
          footer: `HTTP Status Code: ${response.status}`,
          confirmButtonText: "ตกลง",
          confirmButtonColor: "#fecc00",
        });
      }

      // =================================
      // STATUS 401 : UNAUTHORIZED
      // =================================
      else if (response.status === 401) {
        await Swal.fire({
          icon: "error",
          title: "เข้าสู่ระบบไม่สำเร็จ",
          text:
            result.message ||
            "Username หรือ Password ไม่ถูกต้อง",
          footer: `HTTP Status Code: ${response.status}`,
          confirmButtonText: "ตกลง",
        });
      }

      // =================================
      // STATUS 500+ : SERVER ERROR
      // =================================
      else if (response.status >= 500) {
        await Swal.fire({
          icon: "error",
          title: "เซิร์ฟเวอร์เกิดข้อผิดพลาด",
          text:
            result.message ||
            "กรุณาลองใหม่ภายหลัง",
          footer: `HTTP Status Code: ${response.status}`,
          confirmButtonText: "ตกลง",
          confirmButtonColor: "#fe0505",
        });
      }

      // =================================
      // STATUS อื่น ๆ
      // =================================
      else {
        await Swal.fire({
          icon: "error",
          title: "เข้าสู่ระบบไม่สำเร็จ",
          text:
            result.message ||
            "เกิดข้อผิดพลาด กรุณาลองใหม่",
          footer: `HTTP Status Code: ${response.status}`,
          confirmButtonText: "ตกลง",
        });
      }

    } catch (error) {
      console.error("Login Error:", error);

      // กรณีเชื่อมต่อ Server ไม่ได้
      await Swal.fire({
        icon: "warning",
        title: "ไม่สามารถเชื่อมต่อกับเซิร์ฟเวอร์ได้",
        text:
          "กรุณาตรวจสอบการเชื่อมต่ออินเทอร์เน็ต แล้วลองใหม่อีกครั้ง",
        confirmButtonText: "ตกลง",
      });

    } finally {
      setIsLoading(false);
    }
  };

  // =================================
  // RETURN UI
  // =================================
  return (
    <div>
      <h1>Login</h1>

      <form onSubmit={handleLogin}>

        {/* ช่อง Username */}
        <div>
          <label>Username</label>
          <input
            type="text"
            name="txt_username"
            placeholder="กรอก Username"
            value={form.txt_username}
            onChange={handleChange}
            required
          />
        </div>

        {/* ช่อง Password */}
        <div>
          <label>Password</label>
          <input
            type="password"
            name="txt_password"
            placeholder="กรอก Password"
            value={form.txt_password}
            onChange={handleChange}
            required
          />
        </div>

        {/* ปุ่ม Login */}
        <button
          type="submit"
          disabled={isLoading}
        >
          {isLoading
            ? "กำลังเข้าสู่ระบบ..."
            : "เข้าสู่ระบบ"}
        </button>

      </form>
    </div>
  );
}
