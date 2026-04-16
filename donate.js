// FIREBASE SETUP
import { initializeApp } from "https://www.gstatics.com/firebasejs/10.7.1/firebase-app.js";
import { getFirestore,  addDoc, collection } from "https://www.gstatics.com/firebasejs/10.7.1/firebase-firestore.js";

const firebaseConfig = {
    apiKey:"YOUR_KEY",
    authDomain: "YOUR_DOMAIN",
    projectId: "YOUR_ID",
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

//FORM SUBMIT
document.getElementById("donationForm").addEventListener("submit", async (e) => {
    e.preventDefault()

    const name = document.getElementById("name").value;
    const amount = document.getElementById("amount").value;

    if (!name || !amount) return;

    //SAVE TO DATABASE 
    awaitaddDoc(collection(db, "donations"), {
        name,
        amount,
        date: new Date
    });

    document.getElementById("status").innerText = "Saving... Redirecting to payment";

    //REDIRECT TO STRIPE
    window.location.href = "https://buy.stripe.com/My link"; //replace this
});