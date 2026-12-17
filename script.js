const header = document.getElementById("site-header");
const footer = document.getElementById("site-footer");
const navItems = [
  ["Home","index.html"],["Full-stack","full-stack.html"],["HTML","html.html"],
  ["CSS","css.html"],["Bootstrap","bootstrap.html"],["JavaScript","javascript.html"],["References","references.html"],["About me","about.html"]
];
const currentPage = location.pathname.split("/").pop() || "index.html";
if (header) {
  header.innerHTML = `<nav class="navbar navbar-expand-xl site-nav"><div class="container"><a class="navbar-brand brand-lockup" href="index.html"><span class="brand-mark"><svg viewBox="0 0 48 48" aria-hidden="true"><path d="M24 3 5 15l7 2-4 12 11-7 5 22 5-22 11 7-4-12 7-2L24 3Z" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><path d="m24 11-5 10 5-3 5 3-5-10Z" fill="currentColor"/></svg></span><span>ROSHANI<span class="brand-dot">.</span><small>DEVELOPER PORTFOLIO</small></span></a><button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#mainNav" aria-label="Toggle navigation"><span class="navbar-toggler-icon"></span></button><div class="collapse navbar-collapse" id="mainNav"><ul class="navbar-nav ms-auto align-items-xl-center">${navItems.map(([label,url])=>`<li class="nav-item"><a class="nav-link ${currentPage===url?"active":""}" href="${url}">${label}</a></li>`).join("")}<li class="nav-item ms-xl-2"><a class="nav-contact" href="about.html#contact">Ask for help ↗</a></li></ul></div></div></nav>`;
}
if (footer) footer.innerHTML = `<footer class="site-footer"><div class="container footer-inner"><a class="footer-brand" href="index.html">RG<span>.</span></a><p>Designed with curiosity and a little bit of code.</p><div><a href="index.html">Home</a><a href="about.html">About</a><a href="references.html">References</a><a href="about.html#contact">Ask for help</a><a href="mailto:gautamroshani0124@gmail.com">Email</a></div><small>© <span id="year"></span> All rights reserved by Roshani Gautam.</small></div></footer>`;
const year = document.getElementById("year"); if(year) year.textContent = new Date().getFullYear();

document.querySelectorAll(".copy-code").forEach(button => button.addEventListener("click", async () => {
  const target = document.getElementById(button.dataset.copy);
  if (!target) return;
  try { await navigator.clipboard.writeText(target.innerText); button.textContent = "Copied ✓"; }
  catch { button.textContent = "Select code to copy"; }
  setTimeout(()=>button.textContent="Copy code",1800);
}));

const renderButton = document.getElementById("render-html");
if (renderButton) renderButton.addEventListener("click", () => {
  const input = document.getElementById("html-input").value;
  document.getElementById("html-preview").innerHTML = input;
});

let count = 0;
const countNumber = document.getElementById("counter-number");
const countMessage = document.getElementById("counter-message");
const up = document.getElementById("count-up");
if(up) up.addEventListener("click",()=>{count++;countNumber.textContent=count;countMessage.textContent=count===1?"Your first interaction — nice!":`You have clicked ${count} times. Keep going!`;});
const reset = document.getElementById("count-reset");
if(reset) reset.addEventListener("click",()=>{count=0;countNumber.textContent="0";countMessage.textContent="Counter reset. Try again!";});

const checkScore = document.getElementById("check-score");
if(checkScore) checkScore.addEventListener("click",()=>{
  const input = document.getElementById("score-input");
  const result = document.getElementById("score-result");
  const score = Number(input.value);
  if(input.value==="" || score<0 || score>100) result.textContent="Please enter a number from 0 to 100.";
  else if(score>=80) result.textContent=`${score} is a strong result. Excellent effort — keep practising!`;
  else if(score>=60) result.textContent=`${score} is a good foundation. A little more practice can take you further.`;
  else result.textContent=`${score} is a starting point. Review the topic and try again — progress takes practice.`;
});

const colour = document.getElementById("colour-choice"), radius = document.getElementById("radius-choice"), size = document.getElementById("size-choice");
const sample = document.getElementById("demo-style-card");
if(sample && colour && radius && size) {
  const updateStyle = ()=>{sample.style.background=colour.value;sample.style.borderRadius=radius.value+"px";sample.style.fontSize=size.value+"px";document.getElementById("radius-value").textContent=radius.value+"px";document.getElementById("size-value").textContent=size.value+"px";};
  [colour,radius,size].forEach(el=>el.addEventListener("input",updateStyle)); updateStyle();
}


// Show the branded splash only on the home page, once per browser tab session.
const splash = document.getElementById("splash-screen");
const isHomePage = currentPage === "index.html" || currentPage === "";
if (splash && isHomePage && !sessionStorage.getItem("rg-home-splash-shown")) {
  sessionStorage.setItem("rg-home-splash-shown", "yes");
  document.body.classList.add("splash-active");
  window.addEventListener("load", () => {
    window.setTimeout(() => {
      splash.classList.add("splash-hidden");
      document.body.classList.remove("splash-active");
      window.setTimeout(() => splash.remove(), 650);
    }, 900);
  });
} else if (splash) {
  splash.remove();
}

// Ask for help: prepare an email in the visitor's default mail application.
const helpForm = document.getElementById("help-form");
if (helpForm) {
  helpForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const name = document.getElementById("help-name").value.trim();
    const email = document.getElementById("help-email").value.trim();
    const topic = document.getElementById("help-topic").value;
    const message = document.getElementById("help-message").value.trim();
    const feedback = document.getElementById("help-feedback");
    if (!name || !email || !topic || !message) {
      feedback.textContent = "Please complete all fields before sending.";
      return;
    }
    const subject = encodeURIComponent(`Portfolio enquiry: ${topic}`);
    const body = encodeURIComponent(`Hello Roshani,\n\nMy name is ${name}.\nMy email: ${email}\nTopic: ${topic}\n\n${message}`);
    feedback.textContent = "Your email app should open with your message ready to send.";
    window.location.href = `mailto:gautamroshani0124@gmail.com?subject=${subject}&body=${body}`;
  });
}

// Live JavaScript character-counter example.
const liveText = document.getElementById("live-text");
if (liveText) {
  liveText.addEventListener("input", () => {
    const length = liveText.value.length;
    document.getElementById("live-text-count").textContent = `${length} / 160`;
    document.getElementById("live-text-status").textContent =
      length >= 145 ? "You are close to the character limit." :
      length > 0 ? "Your text is updating live." : "Start typing to see the count.";
  });
}

const bootstrapDemoForm = document.getElementById("bootstrap-demo-form");
if (bootstrapDemoForm) bootstrapDemoForm.addEventListener("submit", (event) => {
  event.preventDefault();
  document.getElementById("bootstrap-form-result").textContent = "Demo submitted — no information was sent.";
});
