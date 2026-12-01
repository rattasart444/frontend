
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Swal from "sweetalert2";

const API_URL = "https://api.itdev.cmtc.ac.th/users";

export default function Register() {
  const router = useRouter();

  const [form, setForm] = useState({
    txt_firstname: "",
    txt_lastname: "",
    txt_email: "",
    txt_password: "",
  });

  const [isLoading, setIsLoading] = useState(false);

  // จัดการการเปลี่ยนแปลงข้อมูลใน Input
  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm({
      ...form,
      [name]: value,
    });
  };

  // ฟังก์ชันสมัครสมาชิก
  const handleSubmit = async (e) => {
    e.preventDefault();

    // ตรวจสอบข้อมูลก่อนส่ง
    if (
      !form.txt_firstname.trim() ||
      !form.txt_lastname.trim() ||
      !form.txt_email.trim() ||
      !form.txt_password
    ) {
      await Swal.fire({
        icon: "warning",
        title: "กรุณากรอกข้อมูลให้ครบ",
        html: `
          <p style="font-size:16px;color:#555;">
            โปรดกรอกชื่อ นามสกุล อีเมล และรหัสผ่านให้ครบทุกช่อง
          </p>
        `,
        confirmButtonText: "ตกลง",
        confirmButtonColor: "#d97706",
      });

      return;
    }

    setIsLoading(true);

    try {
      // เตรียมข้อมูลส่งไปยัง API
      const payload = {
        firstname: form.txt_firstname.trim(),
        lastname: form.txt_lastname.trim(),
        username: form.txt_email.trim(),
        password: form.txt_password,
      };

      // ส่งข้อมูลไปยัง API
      const response = await fetch(API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      const result = await response.json().catch(() => ({}));

      // ตรวจสอบสถานะ HTTP
      if (response.ok) {
        await Swal.fire({
          icon: "success",
          title: "200 - OK",
          html: `
            <div style="font-size:20px;font-weight:bold;color:#16a34a;">
              สมัครสมาชิกสำเร็จ!
            </div>
            <p style="font-size:15px;color:#555;margin-top:10px;">
              ระบบได้บันทึกข้อมูลสมาชิกเรียบร้อยแล้ว
            </p>
            <div style="
              background:#dcfce7;
              padding:10px;
              border-radius:8px;
              margin-top:15px;
              color:#166534;
              font-weight:bold;
            ">
              HTTP STATUS : ${response.status}
            </div>
          `,
          confirmButtonText: "เข้าสู่ระบบ",
          confirmButtonColor: "#16a34a",
        });

        router.push("/login");

      } else if (response.status === 400) {
        await Swal.fire({
          icon: "warning",
          title: "400 - Bad Request",
          html: `
            <div style="font-size:20px;font-weight:bold;color:#d97706;">
              ข้อมูลไม่ถูกต้อง!
            </div>
            <p style="font-size:15px;color:#555;margin-top:10px;">
              ${result.error || "กรุณาตรวจสอบข้อมูลที่กรอกอีกครั้ง"}
            </p>
            <div style="
              background:#fef3c7;
              padding:10px;
              border-radius:8px;
              margin-top:15px;
              color:#92400e;
              font-weight:bold;
            ">
              HTTP STATUS : ${response.status}
            </div>
          `,
          confirmButtonText: "ตรวจสอบข้อมูล",
          confirmButtonColor: "#d97706",
        });

      } else if (response.status >= 500) {
        await Swal.fire({
          icon: "error",
          title: `${response.status} - Server Error`,
          html: `
            <div style="font-size:20px;font-weight:bold;color:#dc2626;">
              เซิร์ฟเวอร์เกิดข้อผิดพลาด!
            </div>
            <p style="font-size:15px;color:#555;margin-top:10px;">
              ระบบไม่สามารถดำเนินการสมัครสมาชิกได้
            </p>
            <div style="
              background:#fee2e2;
              padding:10px;
              border-radius:8px;
              margin-top:15px;
              color:#991b1b;
              font-weight:bold;
            ">
              HTTP STATUS : ${response.status}
            </div>
            <p style="font-size:14px;color:#dc2626;margin-top:10px;">
              กรุณาลองใหม่อีกครั้งภายหลัง
            </p>
          `,
          confirmButtonText: "ตกลง",
          confirmButtonColor: "#dc2626",
        });

      } else {
        await Swal.fire({
          icon: "error",
          title: `${response.status} - Error`,
          html: `
            <div style="font-size:18px;font-weight:bold;color:#dc2626;">
              ไม่สามารถสมัครสมาชิกได้
            </div>
            <p style="font-size:15px;color:#555;margin-top:10px;">
              ${result.error || "เกิดข้อผิดพลาด กรุณาลองใหม่"}
            </p>
            <div style="
              background:#fee2e2;
              padding:10px;
              border-radius:8px;
              margin-top:15px;
              color:#991b1b;
              font-weight:bold;
            ">
              HTTP STATUS : ${response.status}
            </div>
          `,
          confirmButtonText: "ตกลง",
          confirmButtonColor: "#dc2626",
        });
      }

    } catch (error) {
      console.error("Register Error:", error);

      await Swal.fire({
        icon: "error",
        title: "Connection Error",
        html: `
          <div style="font-size:20px;font-weight:bold;color:#dc2626;">
            ไม่สามารถเชื่อมต่อเซิร์ฟเวอร์ได้!
          </div>
          <p style="font-size:15px;color:#555;margin-top:10px;">
            กรุณาตรวจสอบอินเทอร์เน็ตและลองใหม่อีกครั้ง
          </p>
        `,
        confirmButtonText: "ตกลง",
        confirmButtonColor: "#dc2626",
      });

    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4 py-8">

      <div className="w-full max-w-md bg-white p-8 rounded-2xl shadow-lg">

        <h1 className="text-3xl font-bold text-center mb-2 text-gray-800">
          Register
        </h1>

        <p className="text-gray-500 text-center mb-6">
          สมัครสมาชิกเพื่อเข้าใช้งานระบบ
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">

          {/* Firstname */}
          <div>
            <label className="block mb-1 font-medium text-gray-700">
              Firstname
            </label>

            <input
              type="text"
              name="txt_firstname"
              value={form.txt_firstname}
              onChange={handleChange}
              placeholder="กรอกชื่อ"
              className="w-full border border-gray-300 rounded-lg px-4 py-2 text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Lastname */}
          <div>
            <label className="block mb-1 font-medium text-gray-700">
              Lastname
            </label>

            <input
              type="text"
              name="txt_lastname"
              value={form.txt_lastname}
              onChange={handleChange}
              placeholder="กรอกนามสกุล"
              className="w-full border border-gray-300 rounded-lg px-4 py-2 text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Email */}
          <div>
            <label className="block mb-1 font-medium text-gray-700">
              Email
            </label>

            <input
              type="email"
              name="txt_email"
              value={form.txt_email}
              onChange={handleChange}
              placeholder="กรอกอีเมล"
              className="w-full border border-gray-300 rounded-lg px-4 py-2 text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Password */}
          <div>
            <label className="block mb-1 font-medium text-gray-700">
              Password
            </label>

            <input
              type="password"
              name="txt_password"
              value={form.txt_password}
              onChange={handleChange}
              placeholder="กรอกรหัสผ่าน"
              className="w-full border border-gray-300 rounded-lg px-4 py-2 text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isLoading}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg transition duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isLoading ? "กำลังสมัครสมาชิก..." : "สมัครสมาชิก"}
          </button>

        </form>

        <p className="text-center text-sm text-gray-500 mt-6">
          มีบัญชีอยู่แล้ว?{" "}
          <button
            type="button"
            onClick={() => router.push("/login")}
            className="text-blue-600 font-semibold hover:underline"
          >
            เข้าสู่ระบบ
          </button>
        </p>

      </div>
    </div>
  );
}
