const form = document.getElementById("bookingForm");

const nationalId =
document.getElementById("nationalId");

const requestDate =
document.getElementById("requestDate");



// الرقم القومي أرقام فقط
nationalId.addEventListener("input", function(){

    this.value = this.value.replace(/\D/g, "");

    if(this.value.length > 14){

        this.value = this.value.slice(0,14);

    }

});

// إرسال الفورم
form.addEventListener("submit", function(e){

    e.preventDefault();

    // الحقول
    const name = document.getElementById("name");

    const phone = document.getElementById("phone");

    const jobNumber =
    document.getElementById("jobNumber");

    const department =
    document.getElementById("department");

    // تنظيف الأخطاء
    document.querySelectorAll(".error-message")
    .forEach(el => el.remove());

    document.querySelectorAll(".input-error")
    .forEach(el=>{

        el.classList.remove("input-error");

    });

    let hasError = false;

    // دالة الخطأ
    function showError(input, message){

        hasError = true;

        input.classList.add("input-error");

        const error = document.createElement("div");

        error.className = "error-message";

        error.innerText = message;

        input.parentElement.appendChild(error);

    }

    // الاسم
  // الاسم
const cleanName = name.value.trim();

const nameRegex =
/^[A-Za-z\u0600-\u06FF\s]+$/;

if(cleanName.length < 8){

    showError(
        name,
        "يرجى كتابة الاسم الثلاثي بالكامل"
    );

}

else if(!nameRegex.test(cleanName)){

    showError(
        name,
        "الاسم يجب أن يحتوي على حروف فقط"
    );

}

else{

    const words =
    cleanName.split(/\s+/);

    if(words.length < 3){

        showError(
            name,
            "يرجى كتابة الاسم ثلاثي على الأقل"
        );

    }

}

    // الرقم القومي المصري
    if(!/^[23][0-9]{13}$/.test(nationalId.value)){

        showError(
            nationalId,
            "الرقم القومي يجب أن يكون 14 رقم ويبدأ بـ 2 أو 3"
        );

    }

    // الهاتف
    if(!/^01[0125][0-9]{8}$/.test(phone.value)){

        showError(
            phone,
            "رقم الهاتف غير صحيح"
        );

    }

    // الرقم الوظيفي
  // الرقم الوظيفي
const jobNum = parseInt(jobNumber.value);

if(
    !/^\d{4,7}$/.test(jobNumber.value) ||
    jobNum < 1000 ||
    jobNum > 180000
){

    showError(
        jobNumber,
        "الرقم الوظيفي يجب أن يكون من 1000 إلى 180000"
    );

}

    // الإدارة
    if(department.value.trim().length < 3){

        showError(
            department,
            "يرجى كتابة الإدارة بشكل صحيح"
        );

    }

    // تاريخ الطلب
    if(requestDate.value === ""){

        showError(
            requestDate,
            "يرجى اختيار تاريخ الطلب"
        );

    }

   

    // الطلبات المختارة
    const selectedRequests = [];

    document
    .querySelectorAll('input[name="طلبات"]:checked')
    .forEach((checkbox)=>{

        selectedRequests.push(checkbox.value);

    });

    // لازم يختار طلب
    if(selectedRequests.length === 0){

        hasError = true;

        alert("يرجى اختيار نوع الطلب");

    }

    // وقف لو فيه أخطاء
    if(hasError) return;

    // تعطيل الزر
    const btn =document.getElementById("submitBtn");

    btn.disabled = true;

    btn.innerHTML = `
<i class="fa-solid fa-spinner fa-spin"></i>
جاري التحويل...
`;

    // رسالة الواتساب
    const message = `
📌 طلب جديد

👤 الاسم:
${name.value}

🆔 الرقم القومي:
${nationalId.value}

📞 رقم الهاتف:
${phone.value}

💼 الرقم الوظيفي:
${jobNumber.value}

🏢 الإدارة:
${department.value}

📋 الطلبات:
${selectedRequests.join(" - ")}

📅 تاريخ الطلب:
${requestDate.value}
`;

    // رقم الواتساب
    const whatsappNumber = "201505104956";

    // رابط الواتساب
    const whatsappURL =
`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

    // فتح الواتساب
    window.location.href = whatsappURL;

    // رسالة نجاح
    form.innerHTML = `
    
    <div class="success-message">
        ✅ تم إرسال طلبك بنجاح
    </div>
    
    `;

});

phone.addEventListener("input", function(){

    this.value = this.value.replace(/\D/g, "");

    if(this.value.length > 11){

        this.value = this.value.slice(0,11);

    }

});