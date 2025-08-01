document.getElementById('btn-cash-out')
.addEventListener('click',function(event){
    event.preventDefault();
    const cashOut = getInputFieldValueById('input-cash-out');
    const input =getInputFieldValueById('cash-out-pin');
    // console.log('inside the click handler',cashOut,input)
    if(input === 1234){
        const balance = getTextFieldValueById('account-balance')
        const newBalance = balance -cashOut;
        document.getElementById('account-balance').innerText =newBalance;
    }
    else{
        alert('wrong your pin number ---->DGM')
    }
})