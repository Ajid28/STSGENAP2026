import { initializeApp } from "https://www.gstatic.com/firebasejs/10.13.1/firebase-app.js";
import {
  getFirestore,
  collection,
  getDocs,
  addDoc,
  deleteDoc,
  updateDoc,
  doc,
  getDoc
} from "https://www.gstatic.com/firebasejs/10.13.1/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyBleSI4Embqmz0yRkvAjWNxzQwXc9yyOTg",
  authDomain: "insancemerlang-e8050.firebaseapp.com",
  projectId: "insancemerlang-e8050",
  storageBucket: "insancemerlang-e8050.firebasestorage.app",
  messagingSenderId: "1098824922175",
  appId: "1:1098824922175:web:fd9ac9be68435ebbba748a"
};


const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
const dataguruCollection = collection(db, "dataguru");



// TAMPILKAN DAFTAR GURU
export async function daftardataguru() {
  const snapshot = await getDocs(dataguruCollection);
  const tabel = document.getElementById("tabelData");
  tabel.innerHTML = "";

  snapshot.forEach((d) => {
    const data = d.data();
    const id = d.id;

    const baris = document.createElement("tr");

    const kolomNip = document.createElement("td");
    kolomNip.textContent = data.Nip;

    const kolomNama= document.createElement("td");
    kolomNama.textContent = data.Nama;

    const kolomJenisKelamin= document.createElement("td");
    kolomJenisKelamin.textContent = data.JenisKelamin;

    const kolomTglLahir= document.createElement("td");
    kolomTglLahir.textContent = data.TglLahir;
    
    const kolomMapel= document.createElement("td");
    kolomMapel.textContent = data.Mapel;

   const kolomAlamat= document.createElement("td");
    kolomAlamat.textContent = data.Alamat;

   const kolomNotlp = document.createElement("td");
    kolomNotlp.textContent = data.Notlp;

   const kolomEmail= document.createElement("td");
    kolomEmail.textContent = data.Email;

   const kolomPendidikan_Terakhir= document.createElement("td");
    kolomPendidikan_Terakhir.textContent = data.Pendidikan_Terakhir;

   
    const kolomAksi = document.createElement("td");

    // tombol edit
    const tombolEdit = document.createElement("a");
    tombolEdit.textContent = "Edit";
    tombolEdit.href = "edit.html?id=" + id;
    tombolEdit.className = "button edit";

    // tombol hapus
    const tombolHapus = document.createElement("button");
    tombolHapus.textContent = "Hapus";
    tombolHapus.onclick = () => hapusdataguru(id);

    kolomAksi.appendChild(tombolEdit);
    kolomAksi.appendChild(document.createTextNode(" "));
    kolomAksi.appendChild(tombolHapus);

    baris.appendChild(kolomNip);
    baris.appendChild(kolomNama);
    baris.appendChild(kolomJenisKelamin);
    baris.appendChild(kolomTglLahir);
    baris.appendChild(kolomMapel);
    baris.appendChild(kolomAlamat);
    baris.appendChild(kolomNotlp);
    baris.appendChild(kolomEmail);
    baris.appendChild(kolomPendidikan_Terakhir);
    baris.appendChild(kolomAksi);

    tabel.appendChild(baris);
  });
}


// TAMBAH DATA GURU

export async function tambahdataguru() {
  const Nip = document.getElementById("Nip").value;
  const Nama = document.getElementById("Nama").value;
  const JenisKelamin = document.getElementById("JenisKelamin").value;
  const TglLahir= document.getElementById("TglLahir").value;
  const Mapel = document.getElementById("Mapel").value;
  const Alamat = document.getElementById("Alamat").value;
  const Notlp = document.getElementById("Notlp").value;
  const Email = document.getElementById("Email").value;
  const Pendidikan_Terakhir = document.getElementById("Pendidikan_Terakhir").value;
  
  
  await addDoc(dataguruCollection,{
    Nip: Nip,
    Nama: Nama,
    JenisKelamin : JenisKelamin, 
    TglLahir: TglLahir, 
    Mapel : Mapel, 
    Alamat : Alamat, 
    Notlp : Notlp, 
    Email : Email, 
    Pendidikan_Terakhir
  });

  window.location.href = "daftar.html";
}



// HAPUS DATA GURU

export async function hapusdataguru(id) {
  if (!confirm("Yakin ingin menghapus data ini?")) return;

  await deleteDoc(doc(db, "dataguru", id));
  await daftardataguru();
}


// AMBIL DATA GURU
export async function ambildataguru(id) {
  const ref = doc(db, "dataguru", id);
  const snap = await getDoc(ref);
  return snap.data();
}


// UBAH DATA GURU

export async function ubahdataguru(id) {
  const Nip = document.getElementById("Nip").value;
  const Nama = document.getElementById("Nama").value;
  const JenisKelamin= document.getElementById("JenisKelamin").value;
  const TglLahir= document.getElementById("TglLahir").value;
  const Mapel= document.getElementById("Mapel").value;
  const Alamat= document.getElementById("Alamat").value;
  const Notlp= document.getElementById("Notlp").value;
  const Email= document.getElementById("Email").value;
  const Pendidikan_Terakhir= document.getElementById("Pendidikan_Terakhir").value;


  await updateDoc(doc(db, "dataguru", id), {
    Nip: Nip,
    Nama: Nama,
    JenisKelamin:JenisKelamin, 
    TglLahir: TglLahir, 
    Mapel : Mapel, 
    Alamat : Alamat, 
    Notlp : Notlp, 
    Email : Email, 
    Pendidikan_Terakhir
  });

  window.location.href = "daftar.html";
}
 const dataguru= document.getElementById("DATAGURU");