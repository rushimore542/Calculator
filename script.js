  const inputValue = document.getElementById("user-input");

      // NUMBER BUTTONS
      document.querySelectorAll(".numbers").forEach(function (item) {
        item.addEventListener("click", function (e) {
          if (inputValue.innerText === "NaN") inputValue.innerText = "";
          if (inputValue.innerText === "0") inputValue.innerText = "";

          inputValue.innerText += e.target.innerHTML.trim();
        });
      });

      // OPERATION BUTTONS
      document.querySelectorAll(".operations").forEach(function (item) {
        item.addEventListener("click", function (e) {
          const btn = e.target.innerHTML.trim();
          const current = inputValue.innerText;
          const lastValue = current[current.length - 1];

          // CLEAR
          if (btn === "AC") {
            inputValue.innerText = "0";
            return;
          }

          // DELETE
          if (btn === "DEL") {
            inputValue.innerText = current.slice(0, -1) || "0";
            return;
          }

          // EQUALS
          if (btn === "=") {
            if (!isNaN(lastValue)) {
              try {
                inputValue.innerText = eval(current);
              } catch {
                inputValue.innerText = "NaN";
              }
            }
            return;
          }

          // AVOID DOUBLE OPERATORS
          if (isNaN(lastValue)) {
            inputValue.innerText = current.slice(0, -1) + btn;
          } else {
            inputValue.innerText += btn;
          }
        });
      });