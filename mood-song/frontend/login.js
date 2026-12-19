// Browser-only demo authentication. Never use real passwords.
const container = document.getElementById("container");
const signInForm = document.querySelector(".sign-in form");
const signUpForm = document.querySelector(".sign-up form");
document.getElementById("register").onclick = () => container.classList.add("active");
document.getElementById("login").onclick = () => container.classList.remove("active");
const users = () => JSON.parse(localStorage.getItem("vibeTuneUsers") || "[]");
const emailOf = form => form.elements.email.value.trim().toLowerCase();
function message(form, text, ok = false) {
    const el = form.querySelector(".auth-message");
    el.textContent = text;
    el.style.color = ok ? "green" : "red";
}
async function hashPassword(password, salt) {
    const encoder = new TextEncoder();
    const key = await crypto.subtle.importKey("raw", encoder.encode(password), "PBKDF2", false, ["deriveBits"]);
    const bits = await crypto.subtle.deriveBits({name:"PBKDF2",salt:encoder.encode(salt),iterations:600000,hash:"SHA-256"},key,256);
    return Array.from(new Uint8Array(bits), b => b.toString(16).padStart(2,"0")).join("");
}
signUpForm.addEventListener("submit", async event => {
    event.preventDefault();
    const button = signUpForm.querySelector("button[type=submit]");
    button.disabled = true;
    try {
        const email = emailOf(signUpForm);
        const name = signUpForm.elements.name.value.trim();
        const password = signUpForm.elements.password.value;
        if (!name || password.length < 8) return message(signUpForm,"Enter a name and at least 8 password characters.");
        if (users().some(u => u.email === email)) return message(signUpForm,"Account already exists.");
        const salt = Array.from(crypto.getRandomValues(new Uint8Array(16)), b => b.toString(16).padStart(2,"0")).join("");
        const passwordHash = await hashPassword(password,salt);
        const list = users();
        if (list.some(u => u.email === email)) return message(signUpForm,"Account already exists.");
        list.push({id:crypto.randomUUID(),name,email,salt,passwordHash});
        localStorage.setItem("vibeTuneUsers",JSON.stringify(list));
        signUpForm.reset();
        signInForm.elements.email.value = email;
        signInForm.elements.password.value = "";
        container.classList.remove("active");
        message(signInForm,"Account created. Sign in with your original password.",true);
    } catch(error) { console.error(error); message(signUpForm,"Registration failed. Use localhost or HTTPS."); }
    finally { button.disabled = false; }
});
signInForm.addEventListener("submit", async event => {
    event.preventDefault();
    const button = signInForm.querySelector("button[type=submit]");
    button.disabled = true;
    try {
        const user = users().find(u => u.email === emailOf(signInForm));
        if (!user || await hashPassword(signInForm.elements.password.value,user.salt) !== user.passwordHash)
            return message(signInForm,"Invalid email or password.");
        localStorage.setItem("vibeTuneCurrentUser",JSON.stringify({id:user.id,name:user.name,email:user.email}));
        window.location.href = "index.html";
    } catch(error) { console.error(error); message(signInForm,"Sign in failed. Use localhost or HTTPS."); }
    finally { button.disabled = false; }
});
