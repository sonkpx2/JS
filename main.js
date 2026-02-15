
        (function() {
            // -------------------- بيانات الاختبار: 20 سؤالاً (متعددة الخيارات) --------------------
            const questions = [
                { question: "أي من التالي يُستخدم لتعريف متغير ثابت في JavaScript؟", options: ["var", "let", "const", "static"], correct: 2 },
                { question: "ما ناتج typeof null في JavaScript؟", options: ["null", "undefined", "object", "string"], correct: 2 },
                { question: "أي دالة تطبع نصًا في وحدة التحكم؟", options: ["console.log()", "print()", "echo()", "write()"], correct: 0 },
                { question: "أي من طرق التخزين تبقى حتى بعد إغلاق المتصفح؟", options: ["Session Storage", "Local Storage", "Cookies فقط", "جميعها"], correct: 1 },
                { question: "كيف تكتب جملة شرطية if في JS؟", options: ["if (i == 5) {}", "if i == 5 then {}", "if (i == 5) then {}", "if i = 5 {}"], correct: 0 },
                { question: "أي من الخيارات يمثل حلقة تكرارية صحيحة؟", options: ["for i=0; i<5; i++ {}", "for (i=0; i<5; i++) {}", "for (i to 5) {}", "foreach (i in 5)"], correct: 1 },
                { question: "أي من هذه ليست لغة برمجة؟", options: ["HTML", "JavaScript", "Python", "Java"], correct: 0 },
                { question: "الفرق بين Local Storage و Session Storage؟", options: ["المدة فقط", "السعة مختلفة", "لا فرق", "الأمان"], correct: 0 },
                { question: "كيف تنشئ دالة في JS؟", options: ["function:myFunction()", "def myFunction()", "function myFunction() {}", "create function myFunction()"], correct: 2 },
                { question: "ما ناتج '5' + 3 في JavaScript؟", options: ["8", "53", "NaN", "خطأ"], correct: 1 },
                { question: "كيف تصل إلى أول عنصر في مصفوفة؟", options: ["arr[0]", "arr[1]", "arr.first()", "arr[last]"], correct: 0 },
                { question: "أي من التالي ليس من أنواع البيانات البدائية في JS؟", options: ["String", "Number", "Boolean", "Object"], correct: 3 },
                { question: "ما هي الطريقة الصحيحة لقراءة cookie؟", options: ["document.cookie", "window.cookie", "navigator.cookie", "cookie.read()"], correct: 0 },
                { question: "أي حلقة تنفذ الكود مرة واحدة على الأقل؟", options: ["for", "while", "do...while", "forEach"], correct: 2 },
                { question: "ماذا يفعل localStorage.removeItem('x')?", options: ["يحذف كل شيء", "يحذف المفتاح x", "يخزن x", "يقرأ x"], correct: 1 },
                { question: "أي من هذه الأطر مخصص للواجهات الأمامية؟", options: ["React", "Node.js", "Django", "Laravel"], correct: 0 },
                { question: "كيف تكتب تعليقًا متعدد الأسطر في JS؟", options: ["// تعليق", "/* تعليق */", "<!-- تعليق -->", "# تعليق"], correct: 1 },
                { question: "ما هو الناتج: Boolean(0) ؟", options: ["true", "false", "0", "undefined"], correct: 1 },
                { question: "أي من التالي يستخدم لتكرار عناصر مصفوفة؟", options: ["map()", "join()", "push()", "pop()"], correct: 0 },
                { question: "ما دورة حياة Session Storage؟", options: ["حتى إغلاق التبويب", "حتى إغلاق المتصفح", "دائمة", "24 ساعة"], correct: 0 }
            ];

            const quizDiv = document.getElementById('quizQuestions');
            const resultDiv = document.getElementById('quizResult');
            const submitBtn = document.getElementById('submitQuiz');

            // بناء أسئلة الاختبار
            function buildQuiz() {
                let html = '';
                questions.forEach((q, index) => {
                    html += `<div class="question-card" data-q-index="${index}">
                        <div class="question-text">${index+1}. ${q.question}</div>
                        <div class="options">`;
                    q.options.forEach((opt, optIndex) => {
                        html += `<label class="option">
                            <input type="radio" name="q${index}" value="${optIndex}">
                            <span>${opt}</span>
                        </label>`;
                    });
                    html += `</div></div>`;
                });
                quizDiv.innerHTML = html;
            }

            // حساب النتيجة
            function calculateScore() {
                let score = 0;
                questions.forEach((q, index) => {
                    const radios = document.getElementsByName(`q${index}`);
                    let selectedValue = null;
                    for (let radio of radios) {
                        if (radio.checked) {
                            selectedValue = radio.value;
                            break;
                        }
                    }
                    if (selectedValue !== null && parseInt(selectedValue) === q.correct) {
                        score++;
                    }
                });
                return score;
            }

            // عرض النتيجة
            submitBtn.addEventListener('click', function() {
                const score = calculateScore();
                resultDiv.style.display = 'block';
                resultDiv.textContent = `🌟 نتيجتك: ${score} من 20`;
                // تمرير سلس إلى النتيجة
                resultDiv.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
            });

            // بناء الاختبار عند تحميل الصفحة
            buildQuiz();

            // إضافة سلاسة النقر للروابط (تكميلي)
            document.querySelectorAll('.nav-links a').forEach(link => {
                link.addEventListener('click', function(e) {
                    e.preventDefault();
                    const targetId = this.getAttribute('href');
                    const targetEl = document.querySelector(targetId);
                    targetEl.scrollIntoView({ behavior: 'smooth' });
                });
            });
        })();
  