const nameInput = document.getElementById("recipient-name");
const phoneInput = document.getElementById("phone");
const nextButton = document.getElementById("next-button");

const nameError = document.getElementById("name-error");
const phoneError = document.getElementById("phone-error");

// 點擊下一步
nextButton.addEventListener("click", function () {

    const name = nameInput.value.trim();
    const phone = phoneInput.value.trim();

    // 清除之前的錯誤訊息
    nameError.textContent = "";
    phoneError.textContent = "";

    let isValid = true;

    // 姓名驗證
    if (name === "") {
        nameError.textContent = "請輸入收件人姓名";
        isValid = false;
    }

    // 手機號碼驗證
    const phonePattern = /^09\d{2}-?\d{3}-?\d{3}$/;

    if (phone === "") {
        phoneError.textContent = "請輸入手機號碼";
        isValid = false;
    } else if (!phonePattern.test(phone)) {
        phoneError.textContent = "手機號碼格式錯誤";
        isValid = false;
    }

    // 驗證結果
    if (isValid) {
        alert("模擬表單驗證成功！");
    }
});