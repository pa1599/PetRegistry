import React, { useState, useEffect } from "react";

const emptyPet = {
  nameTH: "",
  nameEN: "",
  ageYear: "",
  ageMonth: "",
  birthday: "",
  personality: "",
  vaccines: "",
  diseases: "",
  allergies: "",
  owner: "",
};

function getStorageKey(ownerBirthday) {
  return `petdata_${ownerBirthday}`;
}

export default function App() {
  const [loginBirthday, setLoginBirthday] = useState("");
  const [loggedIn, setLoggedIn] = useState(false);
  const [pet, setPet] = useState(emptyPet);
  const [editMode, setEditMode] = useState(true);

  // โหลดข้อมูลเมื่อ login
  useEffect(() => {
    if (loggedIn && loginBirthday) {
      const data = localStorage.getItem(getStorageKey(loginBirthday));
      if (data) {
        setPet(JSON.parse(data));
        setEditMode(false);
      } else {
        setPet({ ...emptyPet });
        setEditMode(true);
      }
    }
  }, [loggedIn, loginBirthday]);

  // บันทึกอัตโนมัติทุกครั้งที่ pet เปลี่ยน
  useEffect(() => {
    if (loggedIn && loginBirthday) {
      localStorage.setItem(getStorageKey(loginBirthday), JSON.stringify(pet));
    }
  }, [pet, loggedIn, loginBirthday]);

  const handleLogin = (e) => {
    e.preventDefault();
    if (loginBirthday) setLoggedIn(true);
  };

  const handleChange = (e) => {
    setPet({ ...pet, [e.target.name]: e.target.value });
  };

  const handleEdit = () => setEditMode(true);

  const handleSave = (e) => {
    e.preventDefault();
    setEditMode(false);
  };

  if (!loggedIn) {
    return (
      <div className="login-box">
        <h2>เข้าสู่ระบบด้วยวันเกิดเจ้าของ (รูปแบบ YYYY-MM-DD)</h2>
        <form onSubmit={handleLogin}>
          <input
            type="date"
            value={loginBirthday}
            onChange={(e) => setLoginBirthday(e.target.value)}
            required
          />
          <button type="submit">เข้าสู่ระบบ</button>
        </form>
      </div>
    );
  }

  return (
    <div className="container">
      <h2>บันทึกข้อมูลสัตว์เลี้ยง</h2>
      <form onSubmit={handleSave} className="pet-form">
        <label>
          ชื่อสัตว์ (ไทย):
          <input
            name="nameTH"
            value={pet.nameTH}
            onChange={handleChange}
            disabled={!editMode}
          />
        </label>
        <label>
          ชื่อสัตว์ (อังกฤษ):
          <input
            name="nameEN"
            value={pet.nameEN}
            onChange={handleChange}
            disabled={!editMode}
          />
        </label>
        <label>
          อายุ (ปี):
          <input
            name="ageYear"
            type="number"
            min="0"
            value={pet.ageYear}
            onChange={handleChange}
            disabled={!editMode}
          />
        </label>
        <label>
          อายุ (เดือน):
          <input
            name="ageMonth"
            type="number"
            min="0"
            max="11"
            value={pet.ageMonth}
            onChange={handleChange}
            disabled={!editMode}
          />
        </label>
        <label>
          วันเกิดสัตว์เลี้ยง:
          <input
            name="birthday"
            type="date"
            value={pet.birthday}
            onChange={handleChange}
            disabled={!editMode}
          />
        </label>
        <label>
          ลักษณะนิสัย:
          <textarea
            name="personality"
            value={pet.personality}
            onChange={handleChange}
            disabled={!editMode}
          />
        </label>
        <label>
          วัคซีนที่ได้รับแต่ละช่วงอายุ:
          <textarea
            name="vaccines"
            value={pet.vaccines}
            onChange={handleChange}
            disabled={!editMode}
          />
        </label>
        <label>
          โรคที่สัตว์เป็น:
          <textarea
            name="diseases"
            value={pet.diseases}
            onChange={handleChange}
            disabled={!editMode}
          />
        </label>
        <label>
          อาหารที่สัตว์แพ้:
          <textarea
            name="allergies"
            value={pet.allergies}
            onChange={handleChange}
            disabled={!editMode}
          />
        </label>
        <label>
          ชื่อเจ้าของสัตว์เลี้ยง:
          <input
            name="owner"
            value={pet.owner}
            onChange={handleChange}
            disabled={!editMode}
          />
        </label>
        {editMode ? (
          <button type="submit">บันทึก</button>
        ) : (
          <button type="button" onClick={handleEdit}>
            แก้ไขข้อมูล
          </button>
        )}
      </form>
      {!editMode && (
        <div className="pet-summary">
          <h3>ข้อมูลสัตว์เลี้ยง</h3>
          <ul>
            <li>
              <b>ชื่อ (ไทย):</b> {pet.nameTH}
            </li>
            <li>
              <b>ชื่อ (อังกฤษ):</b> {pet.nameEN}
            </li>
            <li>
              <b>อายุ:</b> {pet.ageYear} ปี {pet.ageMonth} เดือน
            </li>
            <li>
              <b>วันเกิด:</b> {pet.birthday}
            </li>
            <li>
              <b>ลักษณะนิสัย:</b> {pet.personality}
            </li>
            <li>
              <b>วัคซีนที่ได้รับ:</b> {pet.vaccines}
            </li>
            <li>
              <b>โรค:</b> {pet.diseases}
            </li>
            <li>
              <b>อาหารที่แพ้:</b> {pet.allergies}
            </li>
            <li>
              <b>เจ้าของ:</b> {pet.owner}
            </li>
          </ul>
        </div>
      )}
    </div>
  );
}
