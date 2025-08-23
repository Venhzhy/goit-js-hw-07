const form = document.querySelector('.login-form');

  form.addEventListener('submit', function(event) {
    event.preventDefault(); 

    const { email, password } = form.elements;

    const emailValue = email.value.trim();
    const passwordValue = password.value.trim();

    if (!emailValue || !passwordValue) {
      alert('Усі поля мають бути заповнені');
      return;
    }

    const data = {
      email: emailValue,
      password: passwordValue
    };

    console.log(data);
    form.reset(); 
  });
