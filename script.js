const loginForm = document.getElementById("loginForm")
const emailInput = document.getElementById("email")
const passwordInput = document.getElementById("password")
const successmessage = document.getElementById("successMessage")

//validasi email
function validateEmail(email) {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    return regex.test(email)
}

//validasi password
function validatePassword(password){
    return password.length >=6
}

// event listener untuk validasi real-tine
emailInput.addEventListener("blur", function () {
    if (!validateEmail(this.value)) {
        this.classList.add("invalid")
    } else {
        this.classList.remove("invalid")
    }
})  

passwordInput.addEventListener("blur", function () {
    if (!validateEmail(this.value)) {
        this.classList.add("invalid")
    } else {
        this.classList.remove("invalid")
    }
    })

    //validasi saat input
    emailInput.addEventListener("blur", function () {
    if (!validateEmail(this.value)) {
        this.classList.add("invalid")
    } 
    })

    asswordInput.addEventListener("blur", function () {
    if (!validateEmail(this.value)) {
        this.classList.add("invalid")
    }
    })

    //submit form
    loginForm.addEventListener("submit", (e) => {
        e.preventDefault()

        const email = emailInput.value
        const password = passwordInput.value

        //validasi
        let isValid = true

        if (!validateEmail(email)) {
            emailInput.classList.add("invalid")
            isValid = false
        }

        if (!validatePassword(password)) {
            passwordInput.classList.add("invalid")
            isValid = false
        }

        //jika valid
        if (isValid) {
            console.log("Login successfully", { email, password})

            //tampilan pesan sukses
            successmessage.style.display = "block"

            //reset form
            loginForm.reset()

            //sembunyikan pesan setelah 3 detik
            setTimeout(() => {
                successmessage.style.display = "none"
            }, 3000)
        }
    })

    //tampilan sembunyikan password
    const togglePasswordBtn = document.createElement("button")
    togglePasswordBtn.type = "button"
    togglePasswordBtn.textContent = "👁️"
    togglePasswordBtn.style.cssText = `
    position: absolute;
    right: 15px;
    top: 38px;
    background: none;
    border: none;
    cursor: pointer;
    font-size: 18px;
    `

    const passwordContainer = passwordInput.parentElement
    passwordContainer.style.position = "relative"
    passwordContainer.appendChild(togglePasswordBtn)

    togglePasswordBtn.addEventListener("click" , (e) => {
        e.preventDefault()
        if (passwordInput.type === "password") {
            passwordInput.type = "text"
            togglePasswordBtn.textContent = "👁️‍🗨️"
        } else {
            passwordInput.type = "password"
            togglePasswordBtn.textContent = "👁️"
        }
    })
