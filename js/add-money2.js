document.getElementById('btn-add-money').addEventListener('click', (event) => {
  event.preventDefault();

  const addMoney = getInputFieldValueById('input-add-money');
  const pinNumber = parseInt(document.getElementById('input-pin-number').value);

  if (pinNumber === 1234 && !isNaN(addMoney)) {
    const balance = getTextFieldValueById('account-balance');
    const newBalance = balance + addMoney;
    document.getElementById('account-balance').innerText = newBalance;

    const p = document.createElement('p');
    p.innerText = `Added: ${addMoney} Tk. Balance: ${newBalance}`;
    document.getElementById('transaction-container').appendChild(p);
    
  } else {
    alert('Wrong PIN or invalid amount!');
  }
});