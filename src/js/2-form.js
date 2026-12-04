const form = document.querySelector('.feedback-form');

console.log(form);

const formData = {
    email: "",
    message: "",
};
const saveData = localStorage.getItem('feedback-form-state');
if (saveData) {
    const parsData = JSON.parse(saveData);

    formState.email = parsData.email;
    formState.message = parsData.message;

    form.elements.email.value = formData.email;
     form.elements.message.value = formData.message;
}

form.addEventListener('input', (event) => {
    formState[event.target.name] = event.target.value;
    localStorage.setItem('feedback-form-state', JSON.stringify({
        email: formState.email.trim(),
        message: formState.message.trim(),
    }));
});


form.addEventListener('submit', (event) => {
    event.preventDefault();

    if (formState.email === '' || formState.message === '') {
        console.log(`Fill please all fields`);
    } else {
        console.log(formState);

        localStorage.removeItem('feedback-form-state');

        formData.email === '';
        formData.message === '';
    
        form.reset();
    }
    
});
