const form = document.querySelector('.feedback-form');

console.log(form);

const formData = {
    email: "",
    message: "",
};
const saveData = localStorage.getItem('feedback-form-state');
if (saveData) {
    const parsData = JSON.parse(saveData);

    formData.email = parsData.email;
    formData.message = parsData.message;

    form.elements.email.value = formData.email;
     form.elements.message.value = formData.message;
}

form.addEventListener('input', (event) => {
    formData[event.target.name] = event.target.value;
    localStorage.setItem('feedback-form-state', JSON.stringify({
        email: formData.email.trim(),
        message: formData.message.trim(),
    }));
});


form.addEventListener('submit', (event) => {
    event.preventDefault();

    if (formData.email === '' || formData.message === '') {
        console.log(`Fill please all fields`);
    } else {
        console.log(formData);

        localStorage.removeItem('feedback-form-state');

        formData.email === '';
        formData.message === '';
    
        form.reset();
    }
    
});
