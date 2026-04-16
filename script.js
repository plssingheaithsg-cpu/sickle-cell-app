// SCROLL ANIMATION
window.addEventListener("scroll", () => {
    dovument.querySelectorAll(".reveal"). forEach(el => {
        let top = el.getBoundingClientReact(). top;
        if (top < window.innerHeight - 100) {
            el.classList.add("active");
        }
    });
});

//GENOTYPE CHECKER
document.getElementById("genotypeForm").addEventListener("submit", function(e){
    e.preventDefault();

    let p1 = document.getElementById("parent1").value;
    let p2 = document.getElementById("parent2").value;
    let result = document.getElementById("result");

    if (!p1 || !p2) {
        result.textContent = "please select both genotypes";
        return;
    }
    if (p1 === "SS" && p2 === "SS") {
        result.textContent = "High Risk ❌(100% SS)";
    } else if ((p1 === "AS" && p2 === "AS")) {
        result.textContent = "Risk ⚠️(25% SS)";
    }else{
        result.textContent = "Low Risk ✅"; 
    }
});