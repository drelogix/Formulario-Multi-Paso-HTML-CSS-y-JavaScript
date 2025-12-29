const steps = document.querySelectorAll(".form-step");
const nextBtns = document.querySelectorAll(".next");
const prevBtns = document.querySelectorAll(".prev");
const progressSteps = document.querySelectorAll(".step");

let currentStep = 0;

/* Mostrar paso actual */
function showStep(index) {
  steps.forEach((step) => step.classList.remove("active"));
  progressSteps.forEach((step) => step.classList.remove("active"));

  steps[index].classList.add("active");

  for (let i = 0; i <= index; i++) {
    progressSteps[i].classList.add("active");
  }
}

/* Next */
nextBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    if (currentStep < steps.length - 1) {
      currentStep++;
      showStep(currentStep);
    }
  });
});

/* Prev */
prevBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    if (currentStep > 0) {
      currentStep--;
      showStep(currentStep);
    }
  });
});

/* Init */
showStep(currentStep);
