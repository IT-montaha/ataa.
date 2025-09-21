$(document).ready(function() {
  $("#createAccountForm").submit(function(e) {
    e.preventDefault(); // منع الفورم من الإرسال

    // جمع القيم
    var fullName = $("#full_name").val().trim();
    var email = $("#email").val().trim();
    var password = $("#password").val().trim();
    var courseText = $("#course option:selected").text();

    // التحقق من الحقول الفارغة
    if(!fullName || !email || !password){
      Toastify({
        text: "يرجى ملء جميع الحقول!",
        duration: 3000,
        gravity: "top",
        position: "center",
        backgroundColor: "#e74c3c"
      }).showToast();
      return;
    }

    // التحقق من البريد الإلكتروني
    var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if(!emailPattern.test(email)){
      Toastify({
        text: "الرجاء إدخال بريد إلكتروني صالح!",
        duration: 3000,
        gravity: "top",
        position: "center",
        backgroundColor: "#e67e22"
      }).showToast();
      return;
    }

    // التحقق من طول كلمة المرور
    if(password.length < 6){
      Toastify({
        text: "كلمة المرور قصيرة! يجب أن تكون 6 أحرف على الأقل.",
        duration: 3000,
        gravity: "top",
        position: "center",
        backgroundColor: "#f1c40f"
      }).showToast();
      return;
    }

    // كل شيء صحيح -> عرض إشعار نجاح
    Toastify({
      text: `تم إرسال بياناتك! سنخبرك عندما يتوفر الكورس: "${courseText}"`,
      duration: 4000,
      gravity: "top",
      position: "center",
      backgroundColor: "#198754"
    }).showToast();

    // مسح الفورم
    $(this)[0].reset();
  });
});





$(document).ready(function(){
  $("#loginForm").submit(function(e){
    e.preventDefault();

    // جمع القيم
    var email = $("#email").val().trim();
    var password = $("#password").val().trim();

    // التحقق من الحقول الفارغة
    if(email === "" || password === ""){
      Toastify({
        text: "يرجى ملء جميع الحقول!",
        duration: 3000,
        gravity: "top",
        position: "right",
        backgroundColor: "#e74c3c"
      }).showToast();
      return;
    }

    // التحقق من صحة البريد الإلكتروني
    var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if(!emailPattern.test(email)){
      Toastify({
        text: "الرجاء إدخال بريد إلكتروني صالح!",
        duration: 3000,
        gravity: "top",
        position: "right",
        backgroundColor: "#e67e22"
      }).showToast();
      return;
    }

    // التحقق من طول كلمة المرور
    if(password.length < 6){
      Toastify({
        text: "كلمة المرور قصيرة! يجب أن تكون 6 أحرف على الأقل.",
        duration: 3000,
        gravity: "top",
        position: "right",
        backgroundColor: "#f1c40f"
      }).showToast();
      return;
    }

    // إذا كل شيء صحيح، عرض Modal
    var successModal = new bootstrap.Modal(document.getElementById('successModal'));
    successModal.show();

    // عند إغلاق الـ Modal، التحويل للصفحة الرئيسية
    $('#successModal').on('hidden.bs.modal', function () {
      window.location.href = "index.html";
    });
  });
});

