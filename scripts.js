const toSelect = document.getElementById("to");
const veidsSelect = document.getElementById("veids");
const weightInput = document.getElementById("weight");
const submitButton = document.getElementById("submit");
const outputContainer = document.getElementById("output");




const rates = {

   EU: { standard: 5, express: 10 },

   UK: { standard: 6, express: 12 },

   US: { standard: 7, express: 14 },

   CN: { standard: 8, express: 16 },

};


const remoteSurcharge = {

   EU: 0,

   UK: 2,

   US: 3,

   CN: 4,

};


submitButton.addEventListener('click', () => {
    const toValue = toSelect.value;
    const veidsValue = veidsSelect.value;
    const weightValue = weightInput.value;
    console.log(veidsValue);
    const result = weightValue * rates[toValue][veidsValue] + remoteSurcharge[toValue];
    console.log(result);
    outputContainer.append("Piegāde uz ",toValue,"(" ,veidsValue , ") " ," :", result);
});