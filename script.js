
const nextBtn = document.getElementById('next-button');

const fullName = document.getElementById('recipient-name');
const phone = document.getElementById('phone');

const nameError = document.getElementById('name-error');
const phoneError = document.getElementById('phone-error');

// 點擊下一步：進行表單驗證
nextBtn.addEventListener('click', () => {

    // 清除之前的錯誤訊息
    nameError.textContent = '';
    phoneError.textContent = '';

    const name = fullName.value.trim();
    const phoneValue = phone.value.trim();

    let isValid = true;

    // 姓名驗證
    if (name === '') {
        nameError.textContent = '請輸入收件人姓名';
        isValid = false;
    }

    // 手機號碼驗證
    const phonePattern = /^09\d{2}-?\d{3}-?\d{3}$/;

    if (phoneValue === '') {
        phoneError.textContent = '請輸入手機號碼';
        isValid = false;
    } else if (!phonePattern.test(phoneValue)) {
        phoneError.textContent = '手機號碼格式錯誤';
        isValid = false;
    }

    // 驗證通過
    if (isValid) {
        window.location.href = 'payment-confirm.html';
    }
});
