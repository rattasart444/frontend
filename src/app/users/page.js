"use client";

import { useState, useEffect } from "react";
import Swal from "sweetalert2";
import { useRouter } from "next/navigation";

const API_URL = "https://api.itdev.cmtc.ac.th/users";

export default function UsersPage() {
  const [users, setUsers] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isError, setIsError] = useState(false);
  const [deletingId, setDeletingId] = useState(null);
  const [isAuth, setIsAuth] = useState(false);

  const router = useRouter();

  // ============================================================
  // ดึงข้อมูล Users
  // ต้องประกาศก่อน useEffect
  // ============================================================
  const fetchUsers = async () => {
    setIsLoading(true);
    setIsError(false);

    try {
      const response = await fetch(API_URL);

      if (!response.ok) {
        throw new Error(`Status ${response.status}`);
      }

      const data = await response.json();

      setUsers(data);
    } catch (error) {
      console.error(error);

      setIsError(true);

      await Swal.fire({
        icon: "warning",
        title: "ไม่สามารถโหลดข้อมูลได้",
        text: "กรุณาลองใหม่อีกครั้ง",
        confirmButtonText: "ตกลง",
      });
    } finally {
      setIsLoading(false);
    }
  };

  // ============================================================
  // ตรวจสอบ Login
  // ============================================================
  useEffect(() => {
    const token = localStorage.getItem("token");

    if (!token) {
      router.push("/login");
      return;
    }

    setIsAuth(true);
    fetchUsers();
  }, []);

  // ============================================================
  // ลบสมาชิก
  // ============================================================
  const handleDelete = async (id) => {
    // หาข้อมูลสมาชิกที่ต้องการลบ
    const user = users.find((u) => u.id === id);

    // กล่องยืนยัน
    const result = await Swal.fire({
      icon: "warning",
      title: "ยืนยันการลบข้อมูล",
      html: user
        ? `ต้องการลบ <b>${user.firstname} ${user.lastname}</b> ใช่หรือไม่?<br>เมื่อลบแล้วจะไม่สามารถกู้คืนได้`
        : "เมื่อลบแล้วจะไม่สามารถกู้คืนได้",
      showCancelButton: true,
      confirmButtonText: "ลบเลย",
      cancelButtonText: "ยกเลิก",
      confirmButtonColor: "#dc2626",
      cancelButtonColor: "#6b7280",
      reverseButtons: true,
    });

    // ถ้ากดยกเลิก
    if (!result.isConfirmed) return;

    try {
      setDeletingId(id);

      const response = await fetch(`${API_URL}/${id}`, {
        method: "DELETE",
      });

      if (!response.ok) {
        const data = await response.json().catch(() => ({}));

        throw new Error(
          data.message || `Status ${response.status}`
        );
      }

      // เอาข้อมูลที่ลบออกจากหน้าจอทันที
      setUsers((prev) => prev.filter((u) => u.id !== id));

      await Swal.fire({
        icon: "success",
        title: "ลบข้อมูลเรียบร้อยแล้ว",
        timer: 1500,
        showConfirmButton: false,
      });
    } catch (error) {
      console.error(error);

      await Swal.fire({
        icon: "error",
        title: "ลบข้อมูลไม่สำเร็จ",
        text: error.message || "เกิดข้อผิดพลาด",
        confirmButtonText: "ตกลง",
      });
    } finally {
      setDeletingId(null);
    }
  };

  // ============================================================
  // ถ้ายังไม่ได้ Login
  // ============================================================
  if (!isAuth) {
    return null;
  }

  // ============================================================
  // กำลังโหลด
  // ============================================================
  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center">
        <div className="bg-white/90 backdrop-blur-md rounded-2xl px-8 py-6 shadow-xl text-center">
          <div className="mx-auto mb-3 h-8 w-8 animate-spin rounded-full border-4 border-indigo-500 border-t-transparent" />

          <p className="text-gray-700 font-medium">
            กำลังโหลดข้อมูล...
          </p>
        </div>
      </div>
    );
  }

  // ============================================================
  // Error
  // ============================================================
  if (isError) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center">
        <div className="bg-white/90 backdrop-blur-md rounded-2xl px-8 py-6 shadow-xl text-center">
          <p className="text-red-500 font-semibold mb-3">
            เกิดข้อผิดพลาดในการโหลดข้อมูล
          </p>

          <button
            onClick={fetchUsers}
            className="px-4 py-2 bg-indigo-500 text-white rounded-lg text-sm font-medium hover:bg-indigo-600 transition"
          >
            ลองใหม่อีกครั้ง
          </button>
        </div>
      </div>
    );
  }

  // ============================================================
  // ไม่มีข้อมูล
  // ============================================================
  if (users.length === 0) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center">
        <div className="bg-white/90 backdrop-blur-md rounded-2xl px-8 py-6 shadow-xl text-center text-gray-500">
          ยังไม่มีข้อมูลสมาชิกในระบบ
        </div>
      </div>
    );
  }

  // ============================================================
  // แสดงข้อมูล
  // ============================================================
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-500 to-purple-600 py-10 px-4">
      <div className="max-w-4xl mx-auto">

        <h1 className="text-2xl font-bold text-white text-center mb-6 drop-shadow">
          รายชื่อสมาชิก
        </h1>

        <div className="bg-white/95 backdrop-blur-md rounded-2xl shadow-2xl border border-white/50 overflow-hidden">

          {/* ================= Desktop ================= */}
          <table className="w-full border-collapse hidden md:table">
            <thead>
              <tr className="bg-gradient-to-r from-indigo-500 to-purple-600 text-left text-white">
                <th className="p-3 font-semibold">
                  ลำดับ
                </th>

                <th className="p-3 font-semibold">
                  ชื่อ
                </th>

                <th className="p-3 font-semibold">
                  นามสกุล
                </th>

                <th className="p-3 font-semibold">
                  Username
                </th>

                <th className="p-3 font-semibold text-center">
                  จัดการ
                </th>
              </tr>
            </thead>

            <tbody>
              {users.map((user, index) => (
                <tr
                  key={user.id}
                  className="border-b border-gray-100 even:bg-gray-50 hover:bg-indigo-50 transition-colors"
                >
                  <td className="p-3 text-center text-gray-500">
                    {index + 1}
                  </td>

                  <td className="p-3 text-gray-800">
                    {user.firstname}
                  </td>

                  <td className="p-3 text-gray-800">
                    {user.lastname}
                  </td>

                  <td className="p-3 text-gray-600">
                    {user.username}
                  </td>

                  <td className="p-3">
                    <div className="flex justify-center gap-2">

                      {/* แก้ไข */}
                      <button
                        onClick={() =>
                          router.push(`/users/edit/${user.id}`)
                        }
                        className="px-3 py-1.5 bg-amber-400 hover:bg-amber-500 text-amber-950 rounded-lg text-sm font-medium transition-colors"
                      >
                        แก้ไข
                      </button>

                      {/* ลบ */}
                      <button
                        onClick={() => handleDelete(user.id)}
                        disabled={deletingId === user.id}
                        className="px-3 py-1.5 bg-red-500 hover:bg-red-600 text-white rounded-lg text-sm font-medium transition-colors disabled:opacity-50"
                      >
                        {deletingId === user.id
                          ? "กำลังลบ..."
                          : "ลบ"}
                      </button>

                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {/* ================= Mobile ================= */}
          <div className="md:hidden divide-y divide-gray-100">
            {users.map((user, index) => (
              <div
                key={user.id}
                className="p-4 hover:bg-indigo-50 transition-colors"
              >

                <div className="mb-2">
                  <p className="text-xs text-gray-400 mb-0.5">
                    ลำดับ {index + 1}
                  </p>

                  <p className="font-semibold text-gray-800">
                    {user.firstname} {user.lastname}
                  </p>

                  <p className="text-sm text-gray-500">
                    @{user.username}
                  </p>
                </div>

                <div className="flex gap-2 mt-3">

                  {/* แก้ไข */}
                  <button
                    onClick={() =>
                      router.push(`/users/edit/${user.id}`)
                    }
                    className="flex-1 px-3 py-1.5 bg-amber-400 hover:bg-amber-500 text-amber-950 rounded-lg text-sm font-medium transition-colors"
                  >
                    แก้ไข
                  </button>

                  {/* ลบ */}
                  <button
                    onClick={() => handleDelete(user.id)}
                    disabled={deletingId === user.id}
                    className="px-3 py-1.5 bg-red-500 text-white rounded text-sm disabled:opacity-50"
                  >
                    {deletingId === user.id
                      ? "กำลังลบ..."
                      : "ลบ"}
                  </button>

                </div>
              </div>
            ))}
          </div>

        </div>
      </div>
    </div>
  );
}