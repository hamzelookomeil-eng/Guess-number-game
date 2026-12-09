// انتخاب عناصر HTML
const guessInput = document.getElementById("guessInput");
const checkBtn = document.getElementById("checkBtn");
const restartBtn = document.getElementById("restartBtn");
const result = document.getElementById("result");
const attemptsText = document.getElementById("attempts");

// تولید عدد تصادفی
let randomNumber = Math.floor(Math.random() * 10) + 1;

// تعداد حدس‌ها
let attempts = 0;

// بررسی حدس کاربر
checkBtn.addEventListener("click", function() {

    let userGuess = guessInput.value;

    // بررسی خالی بودن ورودی
    if (userGuess === "") {
        result.innerText = "اول یه عدد وارد کن!";
        result.className = "danger";
        return;
    }

    // بررسی معتبر بودن عدد
    if (guessInput.value.trim() === "" || !Number.isInteger(Number(userGuess))) {
        result.innerText = "لطفاً فقط عدد صحیح وارد کن!";
        result.className = "danger";
        return;
    }

    userGuess = Number(userGuess);

    // بررسی محدوده عدد
    if (userGuess < 1 || userGuess > 10) {
        result.innerText = "عدد باید بین ۱ تا ۱۰ باشد!";
        result.className = "danger";
        return;
    }

    // افزایش تعداد حدس‌ها
    attempts++;
    attemptsText.innerText = attempts;

    // محاسبه اختلاف دو عدد
    let difference = Math.abs(userGuess - randomNumber);

    // تعیین نتیجه با switch case
    switch (difference) {

        case 0:
            result.innerText = "تبریک! برنده شدی 🏆";
            result.className = "success";
            checkBtn.disabled = true;
            break;

        case 1:
            result.innerText = "خیلی نزدیک بودی! 🔥";
            result.className = "warning";
            break;

        case 2:
        case 3:
            result.innerText = "یه کم بیشتر دقت کن!";
            result.className = "warning";
            break;

        default:
            result.innerText = "خیلی دور بودی! 😂";
            result.className = "danger";
    }

});

// شروع مجدد بازی
restartBtn.addEventListener("click", function() {

    randomNumber = Math.floor(Math.random() * 10) + 1;

    attempts = 0;

    attemptsText.innerText = "۰";

    guessInput.value = "";

    result.innerText = "منتظر حدس تو هستیم!";

    result.className = "";

    checkBtn.disabled = false;

});