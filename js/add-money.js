document.getElementById('btn-add-money')
.addEventListener('click',function(event){
    event.preventDefault();

    const inputAddMony = document.getElementById('input-add-money').value;
    const inputPin = document.getElementById('input-pin-number').value;
    const balance = document.getElementById('account-balance').innerText;
    console.log(inputAddMony,inputPin,balance)
    if(inputPin === '0123'){
        const inputAddMonyNumber = parseFloat (inputAddMony);
        const balanceNumber = parseFloat (balance)
        const newNumber = inputAddMonyNumber + balanceNumber;
        document.getElementById('account-balance').innerText=newNumber;
    } 
    else{
        alert('wrong your pin number')
    }
})