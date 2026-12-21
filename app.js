const billingButtons = document.querySelectorAll(".billing-button");
const prices = document.querySelectorAll(".price");
const billingLabels = document.querySelectorAll(".billing-label");
const billingCycles = document.querySelectorAll(".billing-cycle");

billingButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const period = button.dataset.period;

    billingButtons.forEach((item) => {
      const isActive = item === button;
      item.classList.toggle("active", isActive);
      item.setAttribute("aria-pressed", String(isActive));
    });

    prices.forEach((price) => {
      price.textContent = Number(price.dataset[period]).toLocaleString("en-IN");
    });

    billingLabels.forEach((label) => {
      label.textContent = period === "yearly" ? "/ per month, billed yearly" : "/ per month";
    });

    billingCycles.forEach((cycle) => {
      cycle.textContent = period === "yearly" ? "yearly" : "monthly";
    });
  });
});
