document.getElementById('login-btn').addEventListener('click', function(){

    //1. get username input
    const usernameInput = document.getElementById('input-username');
    const username = usernameInput.value;
    console.log(username);

    //2. get password input
    const passwordInput = document.getElementById('input-password');
    const password = passwordInput.value;
    console.log(password);

    //3. match username & password
    if (username == 'admin' && password == 'admin123') {
        
        //3-1 true
        // alert("Login Success");
        window.location.assign("./home.html");

    }
    else {

        //3-2 false
        // alert('Login Failed');
        return;

    }

});