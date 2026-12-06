// SCOUT ACADEMY — INTERACTIVE MODULES
const views = [...document.querySelectorAll(".view")];
const navLinks = [...document.querySelectorAll(".nav-link")];
const crumbCurrent = document.getElementById("crumbCurrent");
const sidebar = document.getElementById("sidebar");
const overlay = document.getElementById("mobileOverlay");

const viewNames = {
  overview: "DASHBOARD", morse: "MORSE CODE", semaphore: "SEMAPHORE",
  quiz: "SCOUT QUIZ", dictionary: "DICTIONARY", challenges: "SKILL CHALLENGES"
};

function showView(name) {
  views.forEach(view => view.classList.toggle("active", view.id === `view-${name}`));
  navLinks.forEach(link => link.classList.toggle("active", link.dataset.view === name));
  crumbCurrent.textContent = viewNames[name] || "DASHBOARD";
  sidebar.classList.remove("open");
  overlay.classList.remove("show");
  window.scrollTo({ top: 0, behavior: "smooth" });
}
document.querySelectorAll("[data-view], [data-go]").forEach(el => {
  el.addEventListener("click", event => {
    event.preventDefault();
    showView(el.dataset.view || el.dataset.go);
  });
});
document.getElementById("menuToggle").addEventListener("click", () => {
  sidebar.classList.toggle("open"); overlay.classList.toggle("show");
});
overlay.addEventListener("click", () => { sidebar.classList.remove("open"); overlay.classList.remove("show"); });
document.getElementById("currentDate").textContent = new Intl.DateTimeFormat("id-ID", {day:"2-digit",month:"short",year:"numeric"}).format(new Date());

// MORSE CODE
const morseMap = {
  A:".-",B:"-...",C:"-.-.",D:"-..",E:".",F:"..-.",G:"--.",H:"....",I:"..",J:".---",
  K:"-.-",L:".-..",M:"--",N:"-.",O:"---",P:".--.",Q:"--.-",R:".-.",S:"...",T:"-",
  U:"..-",V:"...-",W:".--",X:"-..-",Y:"-.--",Z:"--..",
  0:"-----",1:".----",2:"..---",3:"...--",4:"....-",5:".....",6:"-....",7:"--...",8:"---..",9:"----."
};
const reverseMorse = Object.fromEntries(Object.entries(morseMap).map(([k,v])=>[v,k]));
const morseInput = document.getElementById("morseInput");
const morseOutput = document.getElementById("morseOutput");
const morseFeedback = document.getElementById("morseFeedback");

document.getElementById("toMorse").addEventListener("click", () => {
  const value = morseInput.value.trim().toUpperCase();
  if (!value) return morseFeedback.textContent = "Enter a message first.";
  const result = value.split(/\s+/).map(word => [...word].map(char => morseMap[char] || (char === " " ? "" : "?")).join(" ")).join(" / ");
  morseOutput.textContent = result;
  morseFeedback.textContent = "Translation complete. Unknown characters are marked with ?. ";
});
document.getElementById("toText").addEventListener("click", () => {
  const value = morseInput.value.trim();
  if (!value) return morseFeedback.textContent = "Enter Morse code first.";
  const result = value.split(/\s*\/\s*/).map(word => word.trim().split(/\s+/).map(code => reverseMorse[code] || "?").join("")).join(" ");
  morseOutput.textContent = result;
  morseFeedback.textContent = "Decoding complete. Check any ? symbols against the Morse reference.";
});
document.getElementById("clearMorse").addEventListener("click", () => {
  morseInput.value = ""; morseOutput.textContent = "Your translated message will appear here."; morseFeedback.textContent = "Use spaces between Morse letters and / between words when decoding.";
});
document.getElementById("copyMorse").addEventListener("click", async () => {
  const text = morseOutput.textContent;
  try { await navigator.clipboard.writeText(text); morseFeedback.textContent = "Result copied to clipboard."; }
  catch { morseFeedback.textContent = "Copy is unavailable in this browser. Select the result to copy it."; }
});
document.getElementById("morseTable").innerHTML = Object.entries(morseMap).slice(0,36).map(([letter,code])=>`<div class="morse-cell"><span>${letter}</span><b>${code}</b></div>`).join("");

// SEMAPHORE PRACTICE

// SEMAPHORE INTERAKTIF
const semaphoreLetters = document.getElementById("semaphoreLetters");
const semaphoreDetail = document.getElementById("semaphoreDetail");

const leftArm = document.querySelector(".arm-left");
const rightArm = document.querySelector(".arm-right");

// Pindahkan bendera ke ujung masing-masing tangan
leftArm.appendChild(document.querySelector(".flag-left"));
rightArm.appendChild(document.querySelector(".flag-right"));

// Sudut CSS: 0=kanan, 90=bawah, 180=kiri, 270=atas
const semaphoreMap = {
  A:[135,90], B:[180,90], C:[225,90], D:[270,90],
  E:[90,315], F:[90,0], G:[90,45], H:[180,135],
  I:[225,135], J:[270,0], K:[135,270], L:[135,315],
  M:[135,0], N:[135,45], O:[180,225], P:[180,270],
  Q:[180,315], R:[180,0], S:[180,45], T:[225,270],
  U:[225,315], V:[270,45], W:[315,0], X:[315,45],
  Y:[225,0], Z:[0,45]
};

const arahBendera = {
  0:"kanan",
  45:"kanan bawah",
  90:"bawah",
  135:"kiri bawah",
  180:"kiri",
  225:"kiri atas",
  270:"atas",
  315:"kanan atas"
};

"ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("").forEach(letter => {
  const button = document.createElement("button");
  button.type = "button";
  button.textContent = letter;

  button.addEventListener("click", () => {
    semaphoreLetters.querySelectorAll("button")
      .forEach(b => b.classList.remove("selected"));

    button.classList.add("selected");

    const [leftAngle, rightAngle] = semaphoreMap[letter];

    leftArm.style.transform = `rotate(${leftAngle}deg)`;
    rightArm.style.transform = `rotate(${rightAngle}deg)`;

    semaphoreDetail.innerHTML = `
      <span class="detail-label">HURUF YANG DIPILIH</span>
      <strong>${letter}</strong>
      <p>Bendera kiri: ${arahBendera[leftAngle]}.</p>
      <p>Bendera kanan: ${arahBendera[rightAngle]}.</p>
    `;
  });

  semaphoreLetters.appendChild(button);
});


// QUIZ
const questions = [
  {q:"Apa kepanjangan dari HW?",a:["Himpunan Warga","Hizbul Wathan","Himpunan Wathan","Harapan Wawasan"],c:1},
  {q:"Kode Morse menggunakan kombinasi sinyal berupa...",a:["Garis dan lingkaran","Warna dan bentuk","Titik dan garis","Angka dan simbol"],c:2},
  {q:"Apa fungsi utama semaphore?",a:["Komunikasi visual","Mengukur arah angin","Membuat simpul","Menentukan waktu"],c:0},
  {q:"Bagaimana pemisah antarkata yang umum dipakai dalam penulisan Morse teks?",a:["Tanda koma","Garis miring (/)","Tanda seru","Tanda kurung"],c:1},
  {q:"Apa arti tanda titik dalam kode Morse?",a:["Sinyal pendek","Sinyal panjang","Jeda panjang","Akhir pesan"],c:0},
  {q:"Apa yang sebaiknya dilakukan sebelum memulai kegiatan lapangan?",a:["Mengabaikan arahan","Memeriksa kesiapan dan keselamatan","Berjalan sendiri","Membawa perlengkapan sebanyak mungkin"],c:1},
  {q:"Alat yang digunakan dalam semaphore biasanya berupa...",a:["Peluit","Kompas","Dua bendera","Tongkat panjang"],c:2},
  {q:"Apa sikap yang penting dalam kerja regu?",a:["Bekerja sendiri","Saling membantu dan bertanggung jawab","Mendahulukan diri sendiri","Mengabaikan pembagian tugas"],c:1},
  {q:"Apa tujuan latihan kepanduan?",a:["Menghindari kerja sama","Mengembangkan keterampilan dan karakter","Sekadar menghafal istilah","Mengumpulkan perlengkapan"],c:1},
  {q:"Jika belum memahami suatu materi kepanduan, tindakan terbaik adalah...",a:["Menebak tanpa belajar","Mengabaikannya","Bertanya kepada pembina dan mencari referensi tepercaya","Menyebarkan informasi yang belum pasti"],c:2}
];
let quizIndex = 0, quizScore = 0, selectedAnswer = null, quizFinished = false;
const quizStart = document.getElementById("quizStart"), quizQuestion = document.getElementById("quizQuestion"), quizResult = document.getElementById("quizResult");
const quizProgressBar = document.getElementById("quizProgressBar");
function startQuiz(){
  quizIndex=0;quizScore=0;selectedAnswer=null;quizFinished=false;
  quizStart.classList.add("hidden");quizResult.classList.add("hidden");quizQuestion.classList.remove("hidden");
  document.getElementById("quizHeading").textContent="ANSWER THE QUESTIONS";
  renderQuestion();
}
function renderQuestion(){
  const item=questions[quizIndex];selectedAnswer=null;
  document.getElementById("questionNumber").textContent=`QUESTION ${String(quizIndex+1).padStart(2,"0")} / ${questions.length}`;
  document.getElementById("quizCounter").textContent=`${quizIndex+1} / ${questions.length}`;
  document.getElementById("questionText").textContent=item.q;
  document.getElementById("nextQuestion").disabled=true;
  document.getElementById("nextQuestion").innerHTML=quizIndex===questions.length-1?'FINISH TEST <span>✓</span>':'NEXT QUESTION <span>→</span>';
  document.getElementById("answerList").innerHTML=item.a.map((answer,i)=>`<button class="answer-option" data-answer="${i}"><span>${String.fromCharCode(65+i)}.</span> &nbsp;${answer}</button>`).join("");
  document.querySelectorAll(".answer-option").forEach(btn=>btn.addEventListener("click",()=>{
    if(selectedAnswer!==null)return;
    selectedAnswer=Number(btn.dataset.answer);
    const correct=item.c;
    document.querySelectorAll(".answer-option").forEach((option,i)=>{
      option.disabled=true;
      if(i===correct)option.classList.add("correct");
      if(i===selectedAnswer&&i!==correct)option.classList.add("wrong");
    });
    if(selectedAnswer===correct)quizScore++;
    document.getElementById("nextQuestion").disabled=false;
  }));
  quizProgressBar.style.width=`${quizIndex/questions.length*100}%`;
}
document.getElementById("startQuiz").addEventListener("click",startQuiz);
document.getElementById("nextQuestion").addEventListener("click",()=>{
  if(selectedAnswer===null)return;
  quizIndex++;
  if(quizIndex<questions.length)renderQuestion();else finishQuiz();
});
function finishQuiz(){
  quizFinished=true;quizQuestion.classList.add("hidden");quizResult.classList.remove("hidden");
  const score=Math.round(quizScore/questions.length*100);
  document.getElementById("finalScore").textContent=`${score}%`;
  document.getElementById("resultTitle").textContent=score>=80?"EXCELLENT WORK, CADET.":score>=60?"GOOD EFFORT, CADET.":"KEEP TRAINING, CADET.";
  document.getElementById("resultMessage").textContent=`You answered ${quizScore} out of ${questions.length} questions correctly. ${score>=80?"Your knowledge is looking sharp. Keep it up!":"Review the learning modules and try the mission again."}`;
  document.getElementById("quizProgress").textContent=`${score}%`;
  quizProgressBar.style.width="100%";
}
document.getElementById("retryQuiz").addEventListener("click",startQuiz);

// DICTIONARY
const terms=[
["Apel","Kegiatan berkumpul untuk menerima arahan, informasi, atau pemeriksaan."],
["Barisan","Susunan anggota dalam formasi tertentu."],
["Dasa Dharma","Sepuluh pedoman moral dalam Gerakan Pramuka; bukan istilah khusus untuk menggantikan pedoman HW."],
["Hizbul Wathan","Organisasi otonom Muhammadiyah yang bergerak dalam bidang kepanduan."],
["Kompas","Alat navigasi untuk menunjukkan arah berdasarkan medan magnet bumi."],
["Morse","Sistem komunikasi yang menggunakan kombinasi titik dan garis."],
["Navigasi","Proses menentukan posisi dan arah perjalanan."],
["Pionering","Keterampilan membuat konstruksi sederhana menggunakan tongkat dan tali."],
["Qobilah","Satuan atau kelompok kepanduan dalam lingkungan Hizbul Wathan."],
["Regu","Kelompok kecil anggota yang bekerja sama dalam kegiatan."],
["Semaphore","Sistem komunikasi visual menggunakan posisi dua bendera."],
["Simpul","Ikatan tali dengan bentuk dan fungsi tertentu."],
["Tali-temali","Keterampilan menggunakan tali, simpul, dan ikatan."],
["Tanda pengenal","Atribut yang menunjukkan identitas atau keanggotaan."],
["Kepanduan","Pendidikan di luar lingkungan keluarga dan sekolah yang membentuk karakter serta keterampilan."]
];
const dictionaryList=document.getElementById("dictionaryList"), dictionarySearch=document.getElementById("dictionarySearch");
function renderDictionary(filter=""){
  const filtered=terms.filter(([term,meaning])=>(term+" "+meaning).toLowerCase().includes(filter.toLowerCase()));
  document.getElementById("termCount").textContent=`${filtered.length} TERMS`;
  dictionaryList.innerHTML=filtered.length?filtered.map(([term,meaning])=>`<article class="dictionary-item"><strong>${term}</strong><p>${meaning}</p></article>`).join(""):'<div class="empty-state">No matching terms found. Try another keyword.</div>';
}
dictionarySearch.addEventListener("input",e=>renderDictionary(e.target.value));
renderDictionary();

// CHALLENGE ANSWERS
document.querySelectorAll(".challenge-toggle").forEach(button=>{
  button.addEventListener("click",()=>{
    const answer=button.nextElementSibling;
    answer.classList.toggle("hidden");
    button.textContent=answer.classList.contains("hidden")?(button.dataset.answer.startsWith("Practice")?"REVEAL TASK NOTE +":"REVEAL ANSWER +"):"HIDE −";
  });
});
