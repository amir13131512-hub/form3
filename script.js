    const fields = [
      { id: "fullname", message: "لطفاً نام و نام خانوادگی را وارد کنید." },
      { id: "username", message: "نام کاربری نمی‌تواند خالی باشد." },
      { id: "phone", message: "شماره تلفن را وارد کنید." },
      { id: "field", message: "رشته تحصیلی را وارد کنید." },
      { id: "birthdate", message: "تاریخ تولد الزامی است." },
      { id: "password", message: "رمز ورود را وارد کنید." }
    ];

    fields.forEach(field => {
      const input = document.getElementById(field.id);
      const errorDiv = document.getElementById("error-" + field.id);

      input.addEventListener("input", () => {
        if (input.value.trim() === "") {
          input.classList.add("error-input");
          errorDiv.textContent = field.message;
        } else {
          input.classList.remove("error-input");
          errorDiv.textContent = "";
        }
      });
    });

    document.getElementById("liveForm").addEventListener("submit", function(e) {
      e.preventDefault(); 
      let hasError = false;

      fields.forEach(field => {
        const input = document.getElementById(field.id);
        const errorDiv = document.getElementById("error-" + field.id);
        if (input.value.trim() === "") {
          input.classList.add("error-input");
          errorDiv.textContent = field.message;
          hasError = true;
        }
      });

      if (!hasError) {
        
        console.log("فرم آماده ارسال است");
      }
    });