// ===================================
// نسخة تجريبية للعرض
// بتحمّل بيانات وهمية مرة واحدة بس، لو الجهاز لسه فاضي.
// ===================================

(function () {
    var GROUPS_KEY = "amrGroups";
    var STUDENTS_KEY = "amrStudents";
    var MONTH_KEY = "amrMonth";

    if (localStorage.getItem(GROUPS_KEY) || localStorage.getItem(STUDENTS_KEY)) return;

    function key(date) {
        return date.getFullYear() + "-" + String(date.getMonth() + 1).padStart(2, "0");
    }

    var now = new Date();
    var thisMonth = key(now);
    var prev = new Date(now.getFullYear(), now.getMonth() - 1, 1);
    var lastMonth = key(prev);

    var groups = [
        {
            id: "demo-g1",
            name: "مجموعة السبت — سادسة ابتدائي",
            stage: "ابتدائي",
            grade: "السادس الابتدائي",
            day: "السبت",
            time: "16:00",
            fee: 350
        },
        {
            id: "demo-g2",
            name: "مجموعة الاثنين — ثالثة إعدادي",
            stage: "إعدادي",
            grade: "الثالث الإعدادي",
            day: "الاثنين",
            time: "17:30",
            fee: 450
        },
        {
            id: "demo-g3",
            name: "مجموعة الأربعاء — أولى ثانوي",
            stage: "ثانوي",
            grade: "الأول الثانوي",
            day: "الأربعاء",
            time: "18:00",
            fee: 500
        }
    ];

    function student(id, name, phone, groupId, paidThisMonth) {
        var payments = {};
        payments[lastMonth] = true;
        payments[thisMonth] = paidThisMonth;
        return { id: id, name: name, phone: phone, groupId: groupId, payments: payments };
    }

    var students = [
        student("demo-s1", "أحمد محمود", "01000000001", "demo-g1", true),
        student("demo-s2", "مريم سيد", "01000000002", "demo-g1", true),
        student("demo-s3", "يوسف إبراهيم", "01000000003", "demo-g1", false),
        student("demo-s4", "سلمى خالد", "01000000004", "demo-g1", true),
        student("demo-s5", "عمر حسن", "01000000005", "demo-g2", true),
        student("demo-s6", "نور الدين مصطفى", "01000000006", "demo-g2", false),
        student("demo-s7", "هاجر أشرف", "01000000007", "demo-g2", true),
        student("demo-s8", "زياد فتحي", "01000000008", "demo-g3", true),
        student("demo-s9", "ملك طارق", "01000000009", "demo-g3", true),
        student("demo-s10", "عبد الرحمن علي", "01000000010", "demo-g3", false)
    ];

    localStorage.setItem(GROUPS_KEY, JSON.stringify(groups));
    localStorage.setItem(STUDENTS_KEY, JSON.stringify(students));
    localStorage.setItem(MONTH_KEY, thisMonth);
})();
