
"use client";

import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import Swal from "sweetalert2";

const API_URL = "https://api.itdev.cmtc.ac.th/users";

export default function FormEdit() {
  const params = useParams();
  const router = useRouter();
  const id = params.id;

  const [isLoading, setIsLoading] = useState(true);
  const [isError, setIsError] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  const [form, setForm] = useState({
    txt_firstname: "",
    txt_lastname: "",
    txt_username: "",
    txt_password: "",
  });

  // ============================================================
  // ดึงข้อมูล User
  // ============================================================
  const fetchUser = async () => {
    setIsLoading(true);
    setIsError(false);

    try {
      const response = await fetch(`${API_URL}/${id}`);

      if (!response.ok) {
        throw new Error(`Status ${response.status}`);
      }

      const data = await response.json();

      setForm({
        txt_firstname: data.firstname ?? "",
        txt_lastname: data.lastname ?? "",
        txt_username: data.username ?? "",
        txt_password: "",
      });

    } catch (error) {
      console.error(error);

      setIsError(true);

      await Swal.fire({
        icon: "warning",
        title: "ไม่สามารถโหลดข้อมูลได้",
        text: "ไม่พบข้อมูลผู้ใช้หรือไม่สามารถเชื่อมต่อเซิร์ฟเวอร์ได้",
        confirmButtonText: "ตกลง",
      });

    } finally {
      setIsLoading(false);
    }
  };

  // ============================================================
  // เรียก fetchUser หลังจากมี id
  // ============================================================
  useEffect(() => {
    if (id) {
      fetchUser();
    }
  }, [id]);

  // ============================================================
  // เปลี่ยนค่าของ Input
  // ============================================================
  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  // ============================================================
  // ตรวจสอบข้อมูล
  // ============================================================
  const validateForm = () => {
    if (!form.txt_firstname.trim()) {
      Swal.fire({
        icon: "warning",
        title: "กรุณาระบุชื่อ",
        text: "กรุณากรอกชื่อ",
        confirmButtonText: "ตกลง",
      });

      return false;
    }

    if (!form.txt_lastname.trim()) {
      Swal.fire({
        icon: "warning",
        title: "กรุณาระบุนามสกุล",
        text: "กรุณากรอกนามสกุล",
        confirmButtonText: "ตกลง",
      });

      return false;
    }

    if (!form.txt_username.trim()) {
      Swal.fire({
        icon: "warning",
        title: "กรุณาระบุ Username",
        text: "กรุณากรอก Username",
        confirmButtonText: "ตกลง",
      });

      return false;
    }

    return true;
  };

  // ============================================================
  // Update User
  // ============================================================
  const handleUpdate = async (e) => {
    e.preventDefault();

    if (!validateForm()) return;

    try {
      setIsSaving(true);

      // ข้อมูลที่ต้องการส่ง
      const payload = {
        firstname: form.txt_firstname,
        lastname: form.txt_lastname,
        username: form.txt_username,
      };

      // ถ้ามีการกรอกรหัสผ่านใหม่ ค่อยส่ง password
      if (form.txt_password) {
        payload.password = form.txt_password;
      }

      const response = await fetch(`${API_URL}/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      const result = await response.json().catch(() => ({}));

      // ============================================================
      // สำเร็จ
      // ============================================================
      if (response.ok) {
        await Swal.fire({
          icon: "success",
          title: "บันทึกสำเร็จ!",
          text: "ปรับปรุงข้อมูลผู้ใช้เรียบร้อยแล้ว",
          confirmButtonColor: "#2E75B6",
        });

        router.push("/users");
        return;
      }

      // ============================================================
      // Error 400
      // ============================================================
      if (response.status === 400) {
        await Swal.fire({
          icon: "warning",
          title: `ข้อมูลไม่ถูกต้อง (status: ${response.status})`,
          text: result.message || "เกิดข้อผิดพลาด",
          confirmButtonText: "ตกลง",
          confirmButtonColor: "#fecc00",
        });

      }

      // ============================================================
      // Error 500+
      // ============================================================
      else if (response.status >= 500) {
        await Swal.fire({
          icon: "error",
          title: `เกิดข้อผิดพลาดที่เซิร์ฟเวอร์ (status: ${response.status})`,
          text: result.message || "เกิดข้อผิดพลาด",
          confirmButtonText: "ตกลง",
          confirmButtonColor: "#fe0505",
        });

      }

      // ============================================================
      // Error อื่น ๆ เช่น 401 / 403 / 404
      // ============================================================
      else {
        await Swal.fire({
          icon: "error",
          title: `บันทึกไม่สำเร็จ (status: ${response.status})`,
          text: result.message || "เกิดข้อผิดพลาด",
          confirmButtonText: "ตกลง",
        });
      }

    } catch (error) {
      console.error(error);

      await Swal.fire({
        icon: "warning",
        title: "ไม่สามารถเชื่อมต่อกับเซิร์ฟเวอร์ได้",
        text: "กรุณาตรวจสอบการเชื่อมต่ออินเทอร์เน็ต แล้วลองใหม่อีกครั้ง",
        confirmButtonText: "ตกลง",
        confirmButtonColor: "#fc006dcc",
      });

    } finally {
      setIsSaving(false);
    }
  };

  // ============================================================
  // Loading
  // ============================================================
  if (isLoading) {
    return <p className="p-6">กำลังโหลดข้อมูล...</p>;
  }

  // ============================================================
  // Error
  // ============================================================
  if (isError) {
    return (
      <p className="p-6">
        เกิดข้อผิดพลาดในการโหลดข้อมูล
      </p>
    );
  }

  // ============================================================
  // Form
  // ============================================================
  return (
    <div className="max-w-6xl mx-auto p-6">
      <div className="bg-white rounded-lg shadow-md border">

        {/* Header */}
        <div className="border-b px-6 py-4">
          <h1 className="text-2xl font-bold text-gray-800">
            แก้ไขข้อมูลสมาชิก #{id}
          </h1>
        </div>

        {/* Form */}
        <form
          onSubmit={handleUpdate}
          className="p-6 space-y-5"
        >

          {/* Firstname */}
          <div>
            <label className="text-black block mb-2">
              กรุณาระบุชื่อ
            </label>

            <input
              type="text"
              name="txt_firstname"
              value={form.txt_firstname}
              onChange={handleChange}
              className="w-full border text-black border-black rounded-md px-4 py-2"
              placeholder="firstname"
            />
          </div>

          {/* Lastname */}
          <div>
            <label className="text-black block mb-2">
              กรุณาระบุนามสกุล
            </label>

            <input
              type="text"
              name="txt_lastname"
              value={form.txt_lastname}
              onChange={handleChange}
              className="w-full border text-black border-black rounded-md px-4 py-2"
              placeholder="lastname"
            />
          </div>

          {/* Username */}
          <div>
            <label className="text-black block mb-2">
              Username
            </label>

            <input
              type="text"
              name="txt_username"
              value={form.txt_username}
              onChange={handleChange}
              className="w-full border text-black border-black rounded-md px-4 py-2"
              placeholder="username"
            />
          </div>

          {/* Password */}
          <div>
            <label className="text-black block mb-2">
              Password{" "}
              <span className="text-sm text-gray-500">
                (เว้นว่างไว้ถ้าไม่ต้องการเปลี่ยน)
              </span>
            </label>

            <input
              type="password"
              name="txt_password"
              value={form.txt_password}
              onChange={handleChange}
              className="w-full border text-black border-black rounded-md px-4 py-2"
              placeholder="password"
            />
          </div>

          {/* Buttons */}
          <div className="flex gap-3">

            <button
              type="submit"
              disabled={isSaving}
              className="px-5 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isSaving ? "กำลังบันทึก..." : "บันทึกข้อมูล"}
            </button>

            <button
              type="button"
              onClick={() => router.push("/users")}
              className="px-5 py-2 bg-gray-200 text-gray-800 rounded-md hover:bg-gray-300"
            >
              ยกเลิก
            </button>

          </div>

        </form>
      </div>
    </div>
  );
}
