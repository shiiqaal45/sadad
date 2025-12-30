// ================= 1. HEADER ANIMATION (CSS) =================
const headerStyle = document.createElement('style');
headerStyle.innerHTML = `
  @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@400;700&display=swap');

  @keyframes floatText {
    0% { transform: translateX(-5px); text-shadow: 2px 2px 10px rgba(56, 189, 248, 0.2); }
    50% { transform: translateX(5px); text-shadow: 2px 2px 20px rgba(56, 189, 248, 0.5); }
    100% { transform: translateX(-5px); text-shadow: 2px 2px 10px rgba(56, 189, 248, 0.2); }
  }

  .moving-title {
    display: inline-block;
    animation: floatText 4s ease-in-out infinite;
    color: #fff;
    font-weight: 700;
    font-size: 28px;
    letter-spacing: 2px;
  }
`;
document.head.appendChild(headerStyle);

// ================= 2. HEADER SECTION (ONLY TEXT - NO LINKS) =================
const header = document.createElement("header");
header.id = "main-header";

// Qurxinta Header-ka si uu ula mid noqdo Home & Footer
header.setAttribute("style", `
  position: sticky;
  top: 0;
  width: 100%;
  background: #1e293b; 
  padding: 20px 0;
  text-align: center;
  border-bottom: 2px solid rgba(56, 189, 248, 0.2);
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.3);
  z-index: 1000;
  box-sizing: border-box;
  font-family: 'Poppins', sans-serif;
`);

// Kaliya qoraal soc-socda oo aan lahayn wax Links ah
header.innerHTML = `
  <div class="moving-title">
    WELCOME TO <span style="color: #38bdf8;">MY DIGITAL SPACE</span>
  </div>
`;

document.body.prepend(header);

// Interactive Glow markaad mouse-ka dusha saarto
header.onmouseover = () => {
    header.style.backgroundColor = "#1a2436";
    header.style.borderBottomColor = "#38bdf8";
    header.style.transition = "0.5s";
};

header.onmouseout = () => {
    header.style.backgroundColor = "#1e293b";
    header.style.borderBottomColor = "rgba(56, 189, 248, 0.2)";
};
// ================= NAVIGATION =================
//////////////////////////////////////////////////////
/////////////////////////////////////////////////////
///////////////////////////////////////
const nav = document.createElement("nav");
nav.setAttribute(
  "style",
  "background:#f4f4f4; padding:10px 0; text-align:center;"
);
document.body.appendChild(nav);

const ul = document.createElement("ul");
ul.setAttribute("style", "list-style:none; padding:0; margin:0;");
nav.appendChild(ul);

const navItems = [
  { text: "Home", url: "#home" },
  { text: "About", url: "#about" },
  { text: "Chapters", url: "#chapters" },
  { text: "Contact", url: "#contact" }
];

navItems.forEach(item => {
  const li = document.createElement("li");
  li.setAttribute("style", "display:inline; margin:0 15px;");

  const a = document.createElement("a");
  a.textContent = item.text;
  a.href = item.url;
  a.setAttribute(
    "style",
    "text-decoration:none; color:#333; font-weight:bold;"
  );

  li.appendChild(a);
  ul.appendChild(li);
});
/////////////////////////////////////////////////
//////////////////////////////////
// ================= MAIN CONTAINER =================
const main = document.createElement("main");
main.setAttribute("style", "padding:20px; display:flex; justify-content:center; flex-direction: column; align-items: center;");
document.body.appendChild(main);


// ================= HOME SECTION (PREMIUM DESIGN) =================
const homeSection = document.createElement("section");
homeSection.id = "home";

// 1. Qurxinta qaabka guud (Styles) - Waxaan u yeelay kalaro neon iyo glassmorphism
homeSection.setAttribute(
  "style",
  `padding: 80px 40px; 
   margin: 50px auto; 
   width: 65%; 
   min-height: 55vh; 
   border-radius: 30px; 
   background: linear-gradient(135deg, #1a1a2e 0%, #16213e 100%); 
   border: 2px solid #0ef; 
   box-shadow: 0 0 25px rgba(0, 238, 255, 0.3); 
   font-family: 'Segoe UI', Roboto, sans-serif;
   text-align: center;
   color: #ffffff;
   position: relative;
   overflow: hidden;
   transition: all 0.4s ease-in-out;`
);

// 2. HTML-ka gudaha (Oo leh Typing Animation area)
homeSection.innerHTML = `
    <div style="position:absolute; top:-50px; right:-50px; width:150px; height:150px; background:#0ef; filter:blur(100px); opacity:0.4;"></div>
    
    <h1 style="font-size: 45px; margin-bottom: 10px; text-shadow: 2px 2px 10px rgba(0,0,0,0.5);">
        Welcome to Our <span style="color: #0ef; text-shadow: 0 0 15px #0ef;">Digital World</span>
    </h1>
    
    <div style="font-size: 26px; margin: 20px 0; font-weight: 600; letter-spacing: 1px;">
        Everything is <span id="typing-text" style="color: #ff007f; border-right: 3px solid #ff007f; padding-right: 8px; text-shadow: 0 0 10px #ff007f;"></span>
    </div>

    <p style="color: #ccd6f6; line-height: 1.9; font-size: 17px; max-width: 85%; margin: 0 auto; text-align: center; opacity: 0.9;">
        We are absolutely delighted to welcome you to our website. Our platform has been 
        thoughtfully designed to provide you with an exceptional browsing experience. 
        Explore our wealth of information and helpful resources!
    </p>

    <div style="margin-top: 40px;">
        <button id="homeBtn" style="padding: 14px 35px; border-radius: 50px; border: 2px solid #0ef; background: transparent; color: #0ef; font-size: 16px; font-weight: bold; cursor: pointer; transition: 0.3s; box-shadow: 0 0 15px rgba(0,238,255,0.2);">
            Explore More
        </button>
    </div>
`;

// Ku dar bogga (Hubi in 'main' uu jiro, haddii kale document.body ku dar)
if (typeof main !== 'undefined') {
    main.appendChild(homeSection);
} else {
    document.body.appendChild(homeSection);
}

// ================= 3. TYPING ANIMATION SCRIPT =================
const words = ["Creative", "Modern", "Professional", "Responsive", "Fast"];
let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeEffect() {
    const typingElement = document.getElementById("typing-text");
    if (!typingElement) return;

    const currentWord = words[wordIndex];
    
    if (isDeleting) {
        typingElement.textContent = currentWord.substring(0, charIndex - 1);
        charIndex--;
    } else {
        typingElement.textContent = currentWord.substring(0, charIndex + 1);
        charIndex++;
    }

    let speed = isDeleting ? 70 : 150;

    if (!isDeleting && charIndex === currentWord.length) {
        isDeleting = true;
        speed = 2000; // Inta uu joogsanayo markuu qoraalka dhameeyo
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        wordIndex = (wordIndex + 1) % words.length;
        speed = 500;
    }

    setTimeout(typeEffect, speed);
}

// Bilow animation-ka
typeEffect();

// ================= 4. INTERACTIVE EFFECTS (Hover) =================
const homeBtn = document.getElementById("homeBtn");

homeBtn.onmouseover = () => {
    homeBtn.style.background = "#0ef";
    homeBtn.style.color = "#1a1a2e";
    homeBtn.style.boxShadow = "0 0 25px #0ef";
};

homeBtn.onmouseout = () => {
    homeBtn.style.background = "transparent";
    homeBtn.style.color = "#0ef";
    homeBtn.style.boxShadow = "0 0 15px rgba(0,238,255,0.2)";
};

homeSection.onmouseover = () => {
    homeSection.style.transform = "translateY(-10px)";
    homeSection.style.boxShadow = "0 10px 40px rgba(0, 238, 255, 0.5)";
};

homeSection.onmouseout = () => {
    homeSection.style.transform = "translateY(0)";
    homeSection.style.boxShadow = "0 0 25px rgba(0, 238, 255, 0.3)";
};

// ================= ABOUT SECTION (MATCHING DESIGN) =================
const aboutSection = document.createElement("section");
aboutSection.id = "about";

// Qurxinta guud si uu ula mid noqdo Home & Footer
aboutSection.setAttribute(
  "style",
  `display: none; 
   padding: 40px; 
   margin: 40px auto; 
   width: 55%; 
   min-height: 50vh; 
   background: #1e293b; 
   color: #f8fafc;
   border-radius: 20px; 
   border: 1px solid rgba(255, 255, 255, 0.05);
   box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3); 
   font-family: 'Poppins', sans-serif;
   transition: 0.3s ease-in-out;`
);

aboutSection.innerHTML = `
  <h2 style="text-align:center; color: #38bdf8; font-size: 32px; margin-bottom: 25px;">About <span style="color:#fff;">Me</span></h2>
  
  <div style="text-align:center; margin-bottom: 25px;">
    <div style="width:160px; height:160px; background:#0f172a; border: 3px solid #38bdf8; border-radius:50%; display:inline-block; overflow:hidden; box-shadow: 0 0 20px rgba(56, 189, 248, 0.2);">
        <img src="ozil.jpg" alt="Profile" style="width:100%; height:100%; object-fit:cover;">
    </div>
  </div>

  <div style="background: rgba(15, 23, 42, 0.5); padding: 25px; border-radius: 15px; border: 1px solid rgba(255, 255, 255, 0.05);">
    <p style="margin: 10px 0;"><strong style="color: #38bdf8;">Name:</strong> Abdinasir Hasan Hersi</p>
    <p style="margin: 10px 0;"><strong style="color: #38bdf8;">ID:</strong> 902</p>
    <p style="margin: 10px 0;"><strong style="color: #38bdf8;">Email:</strong> Abdinasirh778@gmail.com</p>
    
    <h3 style="color: #38bdf8; border-bottom: 1px solid rgba(56, 189, 248, 0.3); padding-bottom: 5px; margin-top: 25px;">Education</h3>
    <p style="margin: 5px 0;"><strong>University:</strong> Jaziira University</p>
    <p style="margin: 5px 0;"><strong>Class:</strong> BACH 15B</p>
    
    <h3 style="color: #38bdf8; border-bottom: 1px solid rgba(56, 189, 248, 0.3); padding-bottom: 5px; margin-top: 25px;">Skills</h3>
    <ul style="list-style-type: circle; padding-left: 20px; color: #cbd5e1;">
      <li>Mathematics Teacher</li>
      <li>Lesson Planning & Clear Explanation</li>
    </ul>

    <h3 style="color: #38bdf8; border-bottom: 1px solid rgba(56, 189, 248, 0.3); padding-bottom: 5px; margin-top: 25px;">Project Links</h3>
    <ul style="list-style: none; padding: 0;">
      <li style="margin-bottom: 10px;">
        <a href="#" target="_blank" style="color: #38bdf8; text-decoration: none; font-weight: 600;">🔗 Af Soomaali – Barashada Af soomaaliga</a>
      </li>
      <li>
        <a href="#" target="_blank" style="color: #38bdf8; text-decoration: none; font-weight: 600;">🔗 Somali programmers</a>
      </li>
    </ul>
  </div>
`;

main.appendChild(aboutSection);

// --- HOVER EFFECT ---
aboutSection.onmouseover = () => {
    aboutSection.style.borderColor = "rgba(56, 189, 248, 0.3)";
    aboutSection.style.transform = "translateY(-5px)";
};
aboutSection.onmouseout = () => {
    aboutSection.style.borderColor = "rgba(255, 255, 255, 0.05)";
    aboutSection.style.transform = "translateY(0)";
};

// ================= CHAPTERS MENU SECTION =================
const chaptersSection = document.createElement("section");
chaptersSection.id = "chapters";
chaptersSection.setAttribute(
  "style",
  `display:none; padding:20px; border:1px solid rgba(65, 41, 41, 1); margin:20px auto; width:50%; min-height:30vh; border-radius:10px; background:#f9f9f9; box-shadow:0 4px 10px rgba(0,0,0,0.15);`
);

const chaptersTitle = document.createElement("h3");
chaptersTitle.textContent = "Select a Chapter";
chaptersTitle.style.textAlign = "center";
chaptersSection.appendChild(chaptersTitle);

const ol = document.createElement("ol");
["Chapter 7: Objects", "Chapter 8: DOM", "Chapter 9: Events"].forEach((text, index) => {
  const li = document.createElement("li");
  li.textContent = text;
  li.setAttribute("style", "cursor:pointer; margin:10px 0; font-weight:bold; color:blue; text-decoration:underline; font-size:18px;");
  li.onclick = () => openChapter(index + 7); // Passes 7, 8, or 9
  ol.appendChild(li);
});
chaptersSection.appendChild(ol);
main.appendChild(chaptersSection);

// ================= ACTIVE CHAPTER DISPLAY AREA =================
const chapterContentSection = document.createElement("section");
chapterContentSection.id = "chapter-content-view";
chapterContentSection.setAttribute("style", "display:none; width: 60%; background: white; padding: 20px; border: 1px solid #ccc; margin-top: 20px; border-radius:10px;");
main.appendChild(chapterContentSection);

// ================= CONTACT SECTION (MATCHING DESIGN) =================
const contactSection = document.createElement("section");
contactSection.id = "contact";

// Qurxinta guud si uu ula mid noqdo Home & Footer
contactSection.setAttribute(
  "style",
  `display: block; 
   padding: 40px; 
   border-radius: 20px; 
   background: #1e293b; 
   box-shadow: 0 10px 30px rgba(0,0,0,0.3); 
   margin: 40px auto; 
   width: 400px; 
   font-family: 'Poppins', sans-serif;
   border: 1px solid rgba(255, 255, 255, 0.05);
   transition: transform 0.3s ease;`
);

contactSection.innerHTML = `
    <h3 style="text-align:center; color:#38bdf8; font-size: 24px; margin-bottom: 25px;">
        Contact <span style="color:#fff;">Us</span>
    </h3>
    <form style="display: flex; flex-direction: column;">
        <label style="font-weight:600; color: #cbd5e1; margin-bottom: 8px;">Email Address</label>
        <input type="email" placeholder="Enter your email" 
            style="width:100%; padding:12px; margin-bottom:20px; background: #0f172a; border:1px solid rgba(255,255,255,0.1); border-radius:10px; color: white; outline: none; box-sizing: border-box;">
        
        <label style="font-weight:600; color: #cbd5e1; margin-bottom: 8px;">Your Message</label>
        <textarea placeholder="Write your comment" 
            style="width:100%; height:120px; padding:12px; margin-bottom:25px; background: #0f172a; border:1px solid rgba(255,255,255,0.1); border-radius:10px; color: white; outline: none; resize: none; box-sizing: border-box;"></textarea>
        
        <button type="submit" id="contactSubmit"
            style="width:100%; padding:14px; background:transparent; color:#38bdf8; border:2px solid #38bdf8; border-radius:10px; cursor:pointer; font-weight: 700; font-size: 16px; transition: 0.3s;">
            Send Message
        </button>
    </form>
`;

main.appendChild(contactSection);

// --- INTERACTIVE EFFECTS (Hover) ---
const submitBtn = document.getElementById("contactSubmit");

submitBtn.onmouseover = () => {
    submitBtn.style.background = "#38bdf8";
    submitBtn.style.color = "#0f172a";
    submitBtn.style.boxShadow = "0 0 20px rgba(56, 189, 248, 0.4)";
};

submitBtn.onmouseout = () => {
    submitBtn.style.background = "transparent";
    submitBtn.style.color = "#38bdf8";
    submitBtn.style.boxShadow = "none";
};

contactSection.onmouseover = () => {
    contactSection.style.transform = "translateY(-5px)";
};

contactSection.onmouseout = () => {
    contactSection.style.transform = "translateY(0)";
};

// ================= SIDE MENU (MOBILE) =================
const menuBtn = document.createElement("button");
menuBtn.textContent = "☰";
menuBtn.setAttribute("style", "position:fixed; top:20px; left:20px; padding:10px; z-index:1000; cursor:pointer;");
document.body.appendChild(menuBtn);

const sideNav = document.createElement("div");
sideNav.setAttribute("style", "position:fixed; top:0; left:-200px; width:200px; height:100%; background:#f4f4f4; padding-top:60px; transition:0.3s; z-index:999; border-right:1px solid #ccc;");
document.body.appendChild(sideNav);

navItems.forEach(item => {
  const link = document.createElement("a");
  link.textContent = item.text;
  link.href = item.url;
  link.setAttribute("style", "display:block; padding:10px; text-decoration:none; color:#333; border-bottom:1px solid #ddd;");
  sideNav.appendChild(link);
});

let menuOpen = false;
menuBtn.addEventListener("click", () => {
  sideNav.style.left = menuOpen ? "-200px" : "0";
  menuOpen = !menuOpen;
});

// ================= NAVIGATION LOGIC =================
function hideAllSections() {
  document.querySelectorAll("main > section").forEach(sec => sec.style.display = "none");
}

function showSection(sectionId) {
  hideAllSections();
  const target = document.getElementById(sectionId);
  if (target) target.style.display = "block";
}

document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener("click", function (e) {
    e.preventDefault();
    const sectionId = this.getAttribute("href").substring(1);
    showSection(sectionId);
  });
});

// ================= CHAPTER LOGIC INTEGRATION =================

function openChapter(chapNum) {
    hideAllSections();
    chapterContentSection.innerHTML = ""; 
    chapterContentSection.style.display = "block";

    // Back Button
    const backBtn = document.createElement("button");
    backBtn.textContent = "← Back to Chapters";
    backBtn.setAttribute("style", "margin-bottom: 20px; padding: 8px 12px; cursor: pointer; background: #eee; border: 1px solid #ccc; border-radius: 4px;");
    backBtn.onclick = () => showSection("chapters");
    chapterContentSection.appendChild(backBtn);

    const title = document.createElement("h2");
    title.textContent = `Chapter ${chapNum} Content`;
    title.style.borderBottom = "2px solid #333";
    title.style.paddingBottom = "10px";
    chapterContentSection.appendChild(title);

    const contentDiv = document.createElement("div");
    chapterContentSection.appendChild(contentDiv);

    if (chapNum === 7) renderChapter7(contentDiv);
    if (chapNum === 8) renderChapter8(contentDiv);
    if (chapNum === 9) renderChapter9(contentDiv);
}

// ---------------------------------------------------------
// CHAPTER 7: OBJECTS (Completed 1-8)
// ---------------------------------------------------------
function renderChapter7(container) {
    container.innerHTML = `<p>Results are printed below (simulating Console Output):</p>`;
    const output = document.createElement("div");
    output.style.cssText = "background: #282c34; color: #abb2bf; padding: 15px; border-radius: 5px; font-family: monospace; white-space: pre-wrap; line-height: 1.5;";
    container.appendChild(output);

    let logs = "";
    const log = (header, msg) => {
        logs += `\n--- ${header} ---\n${msg}\n`;
        output.textContent = logs;
    };
/**
 * MAIN.JS - DHAMMAAN KOODKA CHAPTER 7 (OBJECTS)
 */

// 1. VARIABLE-S KALA FIRIDSAN (Tusaalaha ka hor intaan Object la isticmaalin)
let studentName = "Axmed";
let studentAge = 20;
let studentIsGraduated = false;

// 2. OBJECT LITERAL NOTATION (Sida xogta kor ku xusan loogu daro hal Object)
const student = {
    firstName: "Axmed",
    lastName: "Cali",
    age: 20,
    isGraduated: false
};

// 3. CONSTRUCTOR FUNCTION (Naqshad ama Template loo isticmaalo abuurista dhowr Object)
function Person(name, age, city) {
    // 'this' waxay u taagantahay object-ga markaas la abuurayo
    this.name = name;
    this.age = age;
    this.city = city;
}

// 4. ABUURISTA OBJECT-YO CUSUB (Isticmaalka 'new' keyword)
const person1 = new Person("Hani", 22, "Muqdisho");
const person2 = new Person("Cumar", 25, "Hargeisa");

// 5. ACCESSING PROPERTIES (Sida loo aqriyo xogta)
// A. Dot Notation
console.log(student.firstName); 

// B. Bracket Notation (Wuxuu faa'iido leeyahay haddii furuhu yahay string ama variable)
console.log(student["lastName"]);

// 6. ADDING PROPERTIES (Ku darista xog cusub markii la sameeyay ka dib)
student.email = "axmed@example.com";
student["phone"] = "0615550000";

// 7. UPDATING PROPERTIES (Wax ka badalka xog hore u jirtay)
student.age = 21;
student["isGraduated"] = true;

// 8. DELETING PROPERTIES (Tirtirista xog ka mid ah Object-ga)
delete student.isGraduated;

// 9. OBJECT METHODS (Functions ku dhex jira Object-ga)
const car = {
    brand: "Toyota",
    model: "Corolla",
    start: function() {
        return "Gaariga " + this.brand + " waa uu kacay.";
    }
};
console.log(car.start());

// 10. NESTED OBJECTS (Object ku dhex jira Object kale)
const user = {
    id: 1,
    info: {
        username: "SomaliDev",
        country: "Somalia",
        city: "Garowe"
    }
};
console.log(user.info.username); // Helitaanka xogta gudaha ku jirta

// 11. ITERATION: FOR...IN LOOP (Dhex wareegga furayaasha Object-ga)
const fruits = { apple: 5, banana: 10, orange: 8 };
for (let key in fruits) {
    console.log("Furaha: " + key + ", Qiimaha: " + fruits[key]);
}

// 12. OBJECT.ENTRIES() (Wuxuu soo celiyaa Array ay ku jiraan [key, value])
const entries = Object.entries(fruits);
console.log(entries);

// 13. OBJECT.VALUES() (Wuxuu soo celiyaa Array ay ku jiraan qiyamka/values oo kaliya)
const values = Object.values(fruits);
console.log(values); // [5, 10, 8]

// 14. OBJECT.KEYS() (Wuxuu soo celiyaa Array ay ku jiraan magacyada/keys oo kaliya)
const keys = Object.keys(fruits);
console.log(keys); // ["apple", "banana", "orange"]

// 15. JSON.PARSE() (Ka badalida JSON string una badalayo JavaScript Object)
const jsonString = '{"name": "Zaki", "age": 30, "city": "Kismaayo"}';
const jsObj = JSON.parse(jsonString);
console.log(jsObj.name); // Zaki

// 16. JSON.STRINGIFY() (Ka badalida JS Object una badalayo JSON string si loo diro)
const backToString = JSON.stringify(jsObj);
console.log(backToString); // '{"name":"Zaki","age":30,"city":"Kismaayo"}'
}

// ---------------------------------------------------------
// CHAPTER 8: DOM MANIPULATION (Completed 1-11 Logic)
// ---------------------------------------------------------
function renderChapter8(container) {
    // Creating the HTML Structure based on file
    container.innerHTML = `
        <div style="border:1px solid #ccc; padding:15px; margin-bottom:15px; background:#fff;">
            <h2 id="Heading1">DOM Manipulation</h2>
            <div id="myId">Original Content (myId)</div>
            <p id="p1" class="para">Paragraph 1 (ID: p1)</p>
            <p id="too" class="para">Target for Initialization.</p>
            <p id="loop" class="para">Loop Target Paragraph.</p>
            <p class="para">Another paragraph with class 'para'.</p>
        </div>
        <div style="display:grid; grid-template-columns: 1fr 1fr; gap:10px;">
            <button id="btn1">1. Change InnerHTML</button>
            <button id="btn2">2. Change TextContent</button>
            <button id="btn3">3. Change Style (Center)</button>
            <button id="btn4">4. Style Loop Element</button>
            <button id="btn5">5. Add Shadows (QuerySelector)</button>
            <button id="btn6">6. Color All 'P' (Tag Name)</button>
            <button id="btn7">7. Create New Element</button>
            <button id="btn8">8. Remove Paragraph 1</button>
        </div>
    `;

    // Initialization Logic (simulating window.onload)
    setTimeout(() => {
        let pToo = document.getElementById("too");
        if(pToo) pToo.innerText = "Initialized: Ready for DOM actions.";
    }, 100);

    // Event Listeners for Buttons
    document.getElementById("btn1").onclick = () => {
        document.getElementById("myId").innerHTML = "Content <b>Changed</b> via innerHTML";
    };
    document.getElementById("btn2").onclick = () => {
        document.getElementById("myId").textContent = "Content Changed via textContent (No HTML)";
    };
    document.getElementById("btn3").onclick = () => {
        const h = document.getElementById("Heading1");
        h.style.textAlign = "center"; h.style.color = "darkred";
    };
    document.getElementById("btn4").onclick = () => {
        const l = document.getElementById("loop");
        l.style.background = "red"; l.style.color = "white"; l.style.padding = "5px";
    };
    document.getElementById("btn5").onclick = () => {
        document.querySelectorAll(".para").forEach(p => p.style.textShadow = "2px 2px 4px #aaa");
    };
    document.getElementById("btn6").onclick = () => {
        const tags = container.getElementsByTagName("p");
        for(let t of tags) t.style.background = "lightblue";
    };
    document.getElementById("btn7").onclick = () => {
        const newP = document.createElement("p");
        newP.textContent = "I am a new element created by JS!";
        newP.style.color = "purple";
        container.querySelector("div").appendChild(newP);
    };
    document.getElementById("btn8").onclick = () => {
        const p1 = document.getElementById("p1");
        if(p1) p1.remove(); else alert("Already removed!");
    };
}

// ---------------------------------------------------------
// CHAPTER 9: EVENTS (Completed 1-10)
// ---------------------------------------------------------
function renderChapter9(container) {
    const style = document.createElement('style');
    style.innerHTML = `
        .evt-box { border:1px solid #ddd; padding:10px; margin-bottom:10px; background:#fafafa; }
        .c9-li { display:inline-block; padding:5px 10px; background:#e0e0e0; margin:2px; cursor:pointer; }
        .focused { border: 2px solid green; }
    `;
    container.appendChild(style);

    container.innerHTML += `
        <div class="evt-box">
            <h3>1. Event Delegation</h3>
            <button id="addBtn">Add Item</button>
            <ul id="itemList" style="padding:0;"><li class="c9-li">Item 1</li><li class="c9-li">Item 2</li></ul>
        </div>

        <div class="evt-box">
            <h3>2. Form Submit</h3>
            <form id="evtForm"><input id="evtInput" placeholder="Type something..."><button>Submit</button></form>
            <small id="formMsg"></small>
        </div>

        <div class="evt-box">
            <h3>3 & 4. Focus & Blur</h3>
            <input id="focusIn" placeholder="Click here to focus">
            <span id="focusMsg"></span>
        </div>

        <div class="evt-box">
            <h3>5 & 6. Keyboard (Down/Up)</h3>
            <input id="keyIn" placeholder="Type here...">
            <div id="keyMsg"></div>
        </div>

        <div class="evt-box">
            <h3>7. Mouse Enter/Leave</h3>
            <div id="mouseBox" style="width:100px; height:50px; background:gray; color:white; text-align:center; line-height:50px;">Hover Me</div>
        </div>

        <div class="evt-box">
            <h3>8 & 9. Click & Double Click</h3>
            <button id="btnClick">Click Me</button>
            <button id="btnDbl">Double Click Me</button>
        </div>

        <div class="evt-box">
            <h3>10. Change Event</h3>
            <select id="sportSel">
                <option value="">Select Sport</option>
                <option>Football</option>
                <option>Basketball</option>
            </select>
            <span id="selMsg"></span>
        </div>
        
        <div style="height:100px; overflow-y:scroll; border:1px dashed #ccc; padding:5px;" id="scrollBox">
            <p>Scroll me! <br>Line 1<br>Line 2<br>Line 3<br>Line 4<br>Line 5<br>Line 6</p>
        </div>
    `;

    // 1. Delegation
    let count = 3;
    const list = document.getElementById("itemList");
    document.getElementById("addBtn").onclick = () => {
        const li = document.createElement("li");
        li.className = "c9-li"; li.textContent = "Item " + count++;
        list.appendChild(li);
    };
    list.onclick = (e) => { if(e.target.tagName==="LI") alert("Delegation: Clicked " + e.target.textContent); };

    // 2. Form
    document.getElementById("evtForm").onsubmit = (e) => {
        e.preventDefault();
        document.getElementById("formMsg").textContent = "Form Submitted: " + document.getElementById("evtInput").value;
    };

    // 3 & 4. Focus/Blur
    const fIn = document.getElementById("focusIn");
    fIn.onfocus = () => { fIn.className = "focused"; document.getElementById("focusMsg").textContent = "Focused!"; };
    fIn.onblur = () => { fIn.className = ""; document.getElementById("focusMsg").textContent = "Blurred."; };

    // 5 & 6. KeyDown/Up
    const kIn = document.getElementById("keyIn");
    kIn.onkeydown = (e) => document.getElementById("keyMsg").textContent = "Key Down: " + e.key;
    kIn.onkeyup = (e) => document.getElementById("keyMsg").textContent += " | Key Up: " + e.key;

    // 7. Mouse
    const mb = document.getElementById("mouseBox");
    mb.onmouseenter = () => mb.style.background = "green";
    mb.onmouseleave = () => mb.style.background = "gray";

    // 8  Click
    document.getElementById("btnClick").onclick = () => alert("Single Click Detected");
    //9.DblClick
    document.getElementById("btnDbl").ondblclick = () => alert("Double Click Detected");

    // 10. Change
    document.getElementById("sportSel").onchange = (e) => document.getElementById("selMsg").textContent = "Selected: " + e.target.value;

    // Bonus: Scroll
    document.getElementById("scrollBox").onscroll = () => console.log("Scrolling happening inside box...");
}

// ================= FOOTER =================
// ================= 1. FOOTER STYLING (CSS via JS) =================
const footerStyle = document.createElement('style');
footerStyle.innerHTML = `
  .footer-link {
    color: #94a3b8;
    text-decoration: none;
    transition: 0.3s ease;
    font-size: 14px;
    margin: 0 10px;
  }
  .footer-link:hover {
    color: #38bdf8;
    text-shadow: 0 0 10px rgba(56, 189, 248, 0.4);
  }
  .social-icon {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 40px;
    height: 40px;
    background: rgba(255,255,255,0.05);
    border-radius: 50%;
    color: #cbd5e1;
    margin: 0 8px;
    transition: 0.4s;
    cursor: pointer;
    border: 1px solid rgba(255,255,255,0.1);
  }
  .social-icon:hover {
    background: #38bdf8;
    color: #0f172a;
    transform: translateY(-5px);
    box-shadow: 0 5px 15px rgba(56, 189, 248, 0.4);
  }
`;
document.head.appendChild(footerStyle);

// ================= 2. FOOTER SECTION =================
const footer = document.createElement("footer");
footer.setAttribute("style", `
  background-color: #0f172a;
  color: #f8fafc;
  padding: 50px 0 30px;
  text-align: center;
  border-top: 1px solid rgba(255,255,255,0.1);
  margin-top: 50px;
  font-family: 'Poppins', sans-serif;
`);

footer.innerHTML = `
  <div style="margin-bottom: 25px;">
    <h2 style="color: #38bdf8; margin-bottom: 10px; font-weight: 700;">My<span style="color: #fff;">Portfolio</span></h2>
    <p style="color: #94a3b8; max-width: 400px; margin: 0 auto; font-size: 14px; line-height: 1.6;">
      Creating exceptional digital experiences with modern web technologies and creative design.
    </p>
  </div>

  <div style="margin-bottom: 30px;">
    <a class="social-icon">f</a>
    <a class="social-icon">𝕏</a>
    <a class="social-icon">in</a>
    <a class="social-icon">git</a>
  </div>

  <div style="margin-bottom: 20px;">
    <a href="#home" class="footer-link">Home</a>
    <a href="#about" class="footer-link">About</a>
    <a href="#chapters" class="footer-link">Chapters</a>
    <a href="#contact" class="footer-link">Contact</a>
  </div>

  <div style="border-top: 1px solid rgba(255,255,255,0.05); padding-top: 20px; font-size: 13px; color: #64748b;">
    &copy; ${new Date().getFullYear()} <span style="color: #38bdf8;">Prepared by Abdinasirow</span>. All Rights Reserved.
  </div>
`;

document.body.appendChild(footer);