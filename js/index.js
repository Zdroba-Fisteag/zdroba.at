console.log(!![]);

(function footerGetYear() {
    const thisyear = new Date();
    document.getElementById("thisyear").textContent = thisyear.getFullYear();
}());