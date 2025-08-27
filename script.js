// Login Button 

document.getElementById('LoginButton')
    .addEventListener('click', function (event) {
        event.preventDefault()
        console.log(event)
        const mobileNumber = 12345678910;
        const pinNumber = 1234;
        const mobileNumberValue = document.getElementById('mobile-number').value

        const mobileNumberValueConverted = parseInt(mobileNumberValue)

        const pinNumberValue = document.getElementById('pin-number').value

        const pinNumberValueConverted = parseInt(pinNumberValue)

        if (mobileNumberValueConverted === mobileNumber && pinNumberValueConverted === pinNumber) {
            window.location.href = 'main.html'
        }
        else {
            alert('Something Went Wrong')
        }

    })