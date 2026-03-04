
const msalConfig = {
  auth: {
    clientId: "61025f7c-c4ce-410f-9694-80615ed9cef2",
    authority: "https://login.microsoftonline.com/common",
    redirectUri: "http://localhost:5500"
  }
};

const msalInstance = new msal.PublicClientApplication(msalConfig);

// Handle redirect after login
msalInstance.handleRedirectPromise().then((response) => {
  if (response) {
    localStorage.setItem("msUser", JSON.stringify(response.account));
    window.location.href = "home.html";
  }
}).catch(error => console.log(error));

function signIn() {
  msalInstance.loginRedirect({
    scopes: ["user.read"]
  });
}

function checkAuth() {
  const user = JSON.parse(localStorage.getItem("msUser"));
  if (!user) {
    window.location.href = "index.html";
  }
  return user;
}

function logout() {
  localStorage.removeItem("msUser");
  window.location.href = "index.html";
}