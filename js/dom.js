
document.getElementById('button-login').addEventListener('click', function(event) {

    event.preventDefault();

    console.log('Login button clicked');

    const phonenumber = document.getElementById('phone-number').value;

    console.log(phonenumber);

});
