
/* ===== 第一頁：收件資料驗證 ===== */

const nextBtn = document.getElementById('next-button');

if (nextBtn) {

    const fullName = document.getElementById('recipient-name');
    const phone = document.getElementById('phone');

    const nameError = document.getElementById('name-error');
    const phoneError = document.getElementById('phone-error');

    nextBtn.addEventListener('click', () => {

        nameError.textContent = '';
        phoneError.textContent = '';

        let isValid = true;

        if (!fullName.value.trim()) {
            nameError.textContent = '請輸入收件人姓名';
            isValid = false;
        }

        const phonePattern = /^09\d{2}-?\d{3}-?\d{3}$/;

        if (!phone.value.trim()) {
            phoneError.textContent = '請輸入手機號碼';
            isValid = false;
        } else if (!phonePattern.test(phone.value.trim())) {
            phoneError.textContent = '手機號碼格式錯誤';
            isValid = false;
        }

        if (isValid) {
            window.location.href = 'payment-confirm.html';
        }
    });
}


/* ===== 第二頁：欄位格式與檢查 ===== */

const submitBtn = document.getElementById('submitBtn');

if (submitBtn) {

    const demoNumber = document.getElementById('demoNumber');
    const demoDate = document.getElementById('demoDate');
    const demoCode = document.getElementById('demoCode');

    const numberError = document.getElementById('number-error');
    const dateError = document.getElementById('date-error');
    const codeError = document.getElementById('code-error');

    // 輸入時自動格式化虛構識別碼
    demoNumber.addEventListener('input', (e) => {

        const digits = e.target.value.replace(/\D/g, '').slice(0, 16);
        e.target.value = digits.replace(/(\d{4})(?=\d)/g, '$1 ');
    });

    // 日期自動加入斜線
    demoDate.addEventListener('input', (e) => {

        const digits = e.target.value
            .replace(/\D/g, '')
            .slice(0, 4);

        e.target.value = digits.length > 2
            ? digits.slice(0, 2) + '/' + digits.slice(2)
            : digits;
    });

    // 演練代碼限制 3 位數字
    demoCode.addEventListener('input', (e) => {

        e.target.value = e.target.value
            .replace(/\D/g, '')
            .slice(0, 3);
    });

    // 欄位檢查
    submitBtn.addEventListener('click', () => {

        numberError.textContent = '';
        dateError.textContent = '';
        codeError.textContent = '';

        let isValid = true;

        if (!demoNumber.value.trim()) {
            numberError.textContent = '請輸入測試識別碼';
            isValid = false;
        } else if (!/^\d{4}( \d{4}){3}$/.test(demoNumber.value)) {
            numberError.textContent = '識別碼格式錯誤';
            isValid = false;
        }

        if (!demoDate.value.trim()) {
            dateError.textContent = '請輸入日期';
            isValid = false;
        } else if (!/^\d{2}\/\d{2}$/.test(demoDate.value)) {
            dateError.textContent = '日期格式錯誤';
            isValid = false;
        }

        if (!demoCode.value.trim()) {
            codeError.textContent = '請輸入演練代碼';
            isValid = false;
        } else if (!/^\d{3}$/.test(demoCode.value)) {
            codeError.textContent = '請輸入 3 位數字';
            isValid = false;
        }

        if (isValid) {
            alert('此頁面為課程模擬，未進行任何付款或資料傳送。');
        }
    });
}
