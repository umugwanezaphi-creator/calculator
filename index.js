const display = document.querySelector("#display");
const buttons = document.querySelectorAll("button");

buttons.forEach(function (button) {
  button.addEventListener("click", function (v) {
    const value = v.target.textContent;

    if (value === "=") {
      try {
        display.value = eval(display.value);
      } catch (error) {
        display.value = "error";
        console.log(error);
      }
      return;
    } else if (value === "c") {
      display.value = "";
      return;
    }
    display.value += value;
  });
});
