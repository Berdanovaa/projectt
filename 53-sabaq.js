// Animatsiya almashishi uchun o'zgaruvchilar
const signUpButton = document.getElementById('signUp');
const signInButton = document.getElementById('signIn');
const container = document.getElementById('container');

const signUpForm = document.getElementById('signUpForm');
const signInForm = document.getElementById('signInForm');

const authSection = document.getElementById('authSection');
const dashboardSection = document.getElementById('dashboardSection');
const logoutBtn = document.getElementById('logoutBtn');

const userName = document.getElementById('userName');
const liveTimeSpan = document.getElementById('liveTime');

// Lokal ro'yxatdan o'tish obyekti (Aslida DB bo'lishi kerak, hozircha virtual baza)
let fakeDatabase = {
    username: "ceo",
    password: "111"
};

// 1. Surilish animatsiyasini bog'lash
signUpButton.addEventListener('click', () => {
    container.classList.add("right-panel-active");
});

signInButton.addEventListener('click', () => {
    container.classList.remove("right-panel-active");
});

// 2. Registratsiya jarayoni
signUpForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const user = document.getElementById('regUser').value.trim();
    const pass = document.getElementById('regPass').value;

    fakeDatabase.username = user;
    fakeDatabase.password = pass;

    alert("Tabriklaymiz, hisobingiz ochildi! Kirish bo'limiga o'tib parolingizni kiriting.");
    
    container.classList.remove("right-panel-active");
    signUpForm.reset();
});

// 3. Login parolni tekshirib ichki dashboardga yo'naltirish
signInForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const user = document.getElementById('loginUser').value.trim();
    const pass = document.getElementById('loginPass').value;

    if (user === fakeDatabase.username && pass === fakeDatabase.password) {
        
        // Birinchi avtorizatsiya oynasi so'nadi (Fade out)
        authSection.style.opacity = '0';
        
        setTimeout(() => {
            authSection.style.display = 'none';
            dashboardSection.classList.add('active'); // Dashboard faollashadi
            
            userName.innerText = user; // Profilga foydalanuvchi nomini yozamiz
            
            // Soatni ishga tushirish (Live Time)
            setInterval(() => {
                const soat = new Date();
                liveTimeSpan.innerText = soat.toLocaleTimeString('uz-UZ');
            }, 1000);

        }, 400);

    } else {
        alert("Xato: Parol noto'g'ri yoki siz hali ro'yxatdan o'tmagansiz!");
    }
});

// 4. Dashboarddan chiqish tizimi (Logout)
logoutBtn.addEventListener('click', (e) => {
    e.preventDefault();
    
    dashboardSection.classList.remove('active');
    authSection.style.display = 'flex';
    setTimeout(() => {
        authSection.style.opacity = '1';
    }, 100);
    
    signInForm.reset();
});