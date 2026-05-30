document.addEventListener('DOMContentLoaded', function () {
    const increaseBtn = document.querySelector('.increase-amount');
    const decreaseBtn = document.querySelector('.decrease-amount');
    const amountDisplay = document.querySelector('.product-amount');

    let amount = 1; // initial amount

    increaseBtn.addEventListener('click', function () {
        amount++;
        amountDisplay.textContent = amount;
    });

    decreaseBtn.addEventListener('click', function () {
        if (amount > 1) {
            amount--;
            amountDisplay.textContent = amount;
        }
    });
});
