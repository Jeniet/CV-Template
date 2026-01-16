document.addEventListener("input", function (e) {
        if (e.target.tagName === "TEXTAREA") {
          e.target.style.height = "auto";
          e.target.style.height =
            Math.min(e.target.scrollHeight, window.innerHeight) + "px";
        }
      });

      window.addEventListener("load", function () {
        document.querySelectorAll("textarea").forEach((textarea) => {
          textarea.style.height = "auto";
          textarea.style.height = textarea.scrollHeight + "px";
        });
      });

      function addBullet(btn) {
        const ul = btn.closest(".section").querySelector("ul");
        const li = document.createElement("li");
        li.innerHTML =
          '<input placeholder="New detail"><button class="bullet-control" onclick="removeBullet(this)">✕</button>';
        ul.appendChild(li);
      }

      function removeBullet(btn) {
        const li = btn.closest("li");
        const ul = li.parentElement;
        if (ul.children.length > 1) {
          li.remove();
        }
      }

      function addContactLine(btn) {
        const contactSection = btn.closest(".section");
        const p = document.createElement("p");
        p.innerHTML =
          '<span class="label-input" contenteditable="true">Label:</span><span contenteditable="true">Value</span><button class="bullet-control" onclick="removeContactLine(this)">✕</button>';
        btn.parentElement.parentElement.insertBefore(p, btn.parentElement);
      }

      function removeContactLine(btn) {
        const p = btn.closest("p");
        const contactDiv = p.closest(".section");
        const allLines = contactDiv.querySelectorAll("p");
        if (allLines.length > 1) {
          p.remove();
        }
      }

      function removeSection(btn) {
        btn.closest(".section").remove();
      }

      function addSection() {
        const section = document.createElement("div");
        section.className = "section dynamic";
        section.innerHTML = `
    <h2><input value="New Section"></h2>
    <ul>
      <li><input placeholder="Detail"><button class="bullet-control" onclick="removeBullet(this)">✕</button></li>
    </ul>
    <div class="controls">
      <button onclick="addBullet(this)">+ Bullet</button>
      <button onclick="removeSection(this)">Remove Section</button>
    </div>
  `;
        document
          .querySelector(".cv-container")
          .insertBefore(section, document.querySelector(".download-button"));
      }