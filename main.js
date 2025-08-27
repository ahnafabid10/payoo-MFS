document.getElementById('add-money-btn')
.addEventListener('click', function(e){
    e.preventDefault()

    const validPin = 1234

    const bank = document.getElementById('bank').value

    const accountNumber = document.getElementById('bank-account-number').value

    const addAmountNumber = parseInt(document.getElementById('add-amount-number').value)

    const addPinNumber = parseInt(document.getElementById('add-pin-number').value)

    const availableBalance = parseInt(document.getElementById("available-balance").innerText)

    if(accountNumber.length !== 11){
        alert('Please Provide Valid Account Number')
        return;
    }

    if(addPinNumber != validPin){
        alert('Please Provide Valid Pin Number')
        return;
    }

    const totalNewAvailableBalance = availableBalance + addAmountNumber; 

    document.getElementById('available-balance').innerText = totalNewAvailableBalance
})


// CashOut Featured
document.getElementById('withdraw-btn').addEventListener('click', function(e){
    e.preventDefault()
    const amount = parseInt(document.getElementById('withdraw-amount').value)

    const availableBalance = parseInt(document.getElementById('available-balance').innerText)

    const afterWithdrawBalance = availableBalance - amount

    console.log(afterWithdrawBalance)

    document.getElementById('available-balance').innerText = afterWithdrawBalance;
    
})



// Toggling Feature

    document.getElementById('add-button').addEventListener('click', function(){

    document.getElementById('cash-out-parent').style.display = 'none'

    document.getElementById('add-money-parent').style.display = 'block'
})

    document.getElementById('cash-out-button').addEventListener('click', function(){
        
    document.getElementById('add-money-parent').style.display = 'none'

    document.getElementById('cash-out-parent').style.display = 'block'
})