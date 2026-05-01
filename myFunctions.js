/* 
   ملف الوظائف البرمجية (myFunctions.js)
   مشروع مادة تصميم وتطوير تطبيقات الوب - S25 
*/

$(document).ready(function() {
    // إخفاء جميع صفوف التفاصيل عند تحميل الصفحة
    $('.detailsRow').hide();

    // إظهار/إخفاء تفاصيل الوجبات عند النقر على الزر
    $('.detailsBtn').click(function() {
        // العثور على صف التفاصيل الذي يلي الصف الحالي للزر
        var detailsRow = $(this).closest('tr').next('.detailsRow');
        
        // تبديل حالة الظهور (إظهار/إخفاء)
        detailsRow.toggle();
        
        // تغيير نص الزر بناءً على الحالة
        if (detailsRow.is(':visible')) {
            $(this).text('إخفاء');
        } else {
            $(this).text('إظهار');
        }
    });
});

/**
 * وظيفة إظهار نموذج الطلب بعد التحقق من اختيار وجبة
 */
function showForm() {
    // التحقق من وجود وجبة واحدة مختارة على الأقل
    var selectedMeals = $('.mealCheck:checked');
    
    if (selectedMeals.length > 0) {
        // إظهار نموذج الطلب
        $('#orderForm').show();
        // التمرير إلى النموذج
        $('html, body').animate({
            scrollTop: $("#orderForm").offset().top
        }, 500);
    } else {
        // رسالة في حال لم يتم اختيار أي وجبة
        alert("يرجى اختيار وجبة واحدة على الأقل قبل المتابعة.");
    }
}

/**
 * وظيفة التحقق من صحة بيانات النموذج
 */
function validateForm() {
    // الحصول على قيم الحقول مع إزالة الفراغات الزائدة من البداية والنهاية
    var fullname = $('#fullname').val().trim();
    var account = $('#account').val().trim();
    var date = $('#date').val().trim();
    var mobile = $('#mobile').val().trim();

    // تعبيرات منتظمة للتحقق (Regex)
    // الاسم: أحرف إنكليزية، فراغ واحد، أحرف إنكليزية
    var nameRegex = /^[a-zA-Z]+\s[a-zA-Z]+$/; 
    // الحساب: 6 أرقام بالضبط
    var accountRegex = /^\d{6}$/;              
    // التاريخ: تنسيق dd-mm-yyyy
    var dateRegex = /^\d{2}-\d{2}-\d{4}$/;      
    // الموبايل: يبدأ بـ 09، ثم (3,4,5,6,8,9)، ثم 7 أرقام
    var mobileRegex = /^09(3|4|5|6|8|9)\d{7}$/; 

    // التحقق من رقم الحساب (إلزامي)
    if (account === "") {
        alert("خطأ: يجب إدخال رقم الحساب المصرفي.");
        return false;
    }
    if (!accountRegex.test(account)) {
        alert("خطأ: رقم الحساب يجب أن يتكون من 6 أرقام فقط.");
        return false;
    }

    // التحقق من الاسم الكامل (اختياري، ولكن إذا أُدخل يجب أن يكون صحيحاً)
    if (fullname !== "" && !nameRegex.test(fullname)) {
        alert("خطأ: الاسم يجب أن يكون باللغة الإنكليزية مع فراغ واحد فقط بين الاسم والكنية (مثال: Ahmad Salameh).");
        return false;
    }

    // التحقق من التاريخ (اختياري، ولكن إذا أُدخل يجب أن يكون صحيحاً)
    if (date !== "" && !dateRegex.test(date)) {
        alert("خطأ: يرجى إدخال التاريخ بصيغة dd-mm-yyyy (مثال: 01-05-2026).");
        return false;
    }

    // التحقق من رقم الموبايل (اختياري، ولكن إذا أُدخل يجب أن يكون صحيحاً)
    if (mobile !== "" && !mobileRegex.test(mobile)) {
        alert("خطأ: رقم الموبايل غير صحيح. يجب أن يبدأ بـ 09 متبوعاً برمز الشبكة الصحيح ثم 7 أرقام.");
        return false;
    }

    // في حال نجاح كل التحققات، نقوم بمعالجة الطلب وإظهار النتائج
    processOrder();
    
    // منع إرسال النموذج للمخدم (preventDefault)
    return false;
}

/**
 * معالجة بيانات الطلب وعرض رسالة النجاح
 */
function processOrder() {
    var selectedMealNames = [];
    var totalPrice = 0;

    // المرور على الوجبات المختارة لجمع أسمائها وأسعارها
    $('.mealCheck:checked').each(function() {
        var row = $(this).closest('tr');
        var mealName = row.find('td').eq(3).text(); // العنوان موجود في العمود الرابع (index 3)
        var mealPrice = parseInt($(this).val());
        
        selectedMealNames.push(mealName);
        totalPrice += mealPrice;
    });

    // حساب الضريبة والربح الصافي
    var tax = totalPrice * 0.10; // 10% ضريبة
    var netAmount = totalPrice + tax;

    // بناء رسالة التأكيد
    var confirmationMessage = "تم التحقق من البيانات بنجاح!\n\n";
    confirmationMessage += "تفاصيل الطلب:\n";
    confirmationMessage += "----------------------------\n";
    confirmationMessage += "الوجبات: " + selectedMealNames.join(" - ") + "\n";
    confirmationMessage += "السعر الإجمالي: " + totalPrice.toLocaleString() + " ل.س\n";
    confirmationMessage += "قيمة الضريبة (10%): " + tax.toLocaleString() + " ل.س\n";
    confirmationMessage += "المبلغ الصافي: " + netAmount.toLocaleString() + " ل.س\n";
    confirmationMessage += "----------------------------\n";
    confirmationMessage += "شكراً لطلبكم من مطعم الأكاديمية!";

    // عرض الرسالة في نافذة منبثقة
    alert(confirmationMessage);
}