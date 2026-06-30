const openPopup = document.getElementById("openPopup");
const closePopup = document.getElementById("closePopup");
const socialPopup = document.getElementById("socialPopup");

// فتح
openPopup.addEventListener("click", () => {
    socialPopup.classList.add("active");
});

// قفل
closePopup.addEventListener("click", () => {
    socialPopup.classList.remove("active");
});

// قفل عند الضغط خارج الصندوق
socialPopup.addEventListener("click", (e) => {
    if (e.target === socialPopup) {
        socialPopup.classList.remove("active");
    }
});


const bankPopup =
document.getElementById("bankPopup");

const openBankPopup =
document.getElementById("openBankPopup");

const closeBankPopup =
document.getElementById("closeBankPopup");

openBankPopup.onclick = () => {
    bankPopup.classList.add("active");
};

closeBankPopup.onclick = () => {
    bankPopup.classList.remove("active");
};

function copyAccount(){
    navigator.clipboard.writeText("123456789");

    alert("تم نسخ رقم الحساب");
}



