const feeForm = document.getElementById('feeForm');
const feeResult = document.getElementById('feeResult');
const callbackRequest = document.getElementById('callbackRequest');
const callbackPhone = document.getElementById('callbackPhone');
const callbackMessage = document.getElementById('callbackMessage');

const feeRanges = {
    Playgroup: '₹6,000 - ₹8,000',
    Nursery: '₹8,000 - ₹10,500',
    LKG: '₹10,500 - ₹13,000',
    UKG: '₹11,500 - ₹14,500',
    'Day Care': '₹7,500 - ₹9,500'
};

if (feeForm) {
    feeForm.addEventListener('submit', (event) => {
        event.preventDefault();
        const program = document.getElementById('programSelect').value;
        const age = document.getElementById('childAge').value;

        if (!program || !age) {
            feeResult.textContent = 'Please select a program and enter the child’s age to see the estimate.';
            return;
        }

        feeResult.innerHTML = `<strong>Estimated monthly fee for ${program}:</strong> ${feeRanges[program] || 'Please contact us for an exact quote.'}`;
    });
}

if (callbackRequest) {
    callbackRequest.addEventListener('click', () => {
        const phone = callbackPhone.value.trim();
        if (!phone) {
            callbackMessage.textContent = 'Please enter your phone number to request a callback.';
            return;
        }
        callbackMessage.textContent = 'Thank you! We will contact you at ' + phone + ' soon.';
    });
}
