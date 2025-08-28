 function createFields() {
      const form = document.getElementById('medicineForm');
      form.innerHTML = "";
      let num = document.getElementById('numMedicines').value;

      if (num > 0) {
        for (let i = 1; i <= num; i++) {
          form.innerHTML += `
            <div class="medicine-card">
              <h3>Medicine ${i}</h3>
              <label>Medicine Name:</label>
              <input type="text" id="medicine${i}" required>
              <label>Dosage:</label>
              <input type="text" id="dosage${i}" required>
              <label>Time Interval (hours):</label>
              <input type="number" id="interval${i}" required>
              <label>Upload Medicine Image(s):</label>
              <input type="file" id="fileUpload${i}" multiple accept="image/*">
              <div class="preview" id="preview${i}"></div>
            </div>
          `;
        }
        form.innerHTML += `<button type="button" onclick="saveMedicines()">Save Medicines</button>`;

        // Attach image preview listeners
        for (let i = 1; i <= num; i++) {
          const fileInput = document.getElementById(`fileUpload${i}`);
          const preview = document.getElementById(`preview${i}`);

          fileInput.addEventListener("change", () => {
            preview.innerHTML = ""; // clear old previews
            const files = fileInput.files;

            for (const file of files) {
              if (!file.type.startsWith("image/")) continue;
              const reader = new FileReader();
              reader.onload = e => {
                const img = document.createElement("img");
                img.src = e.target.result;
                preview.appendChild(img);
              };
              reader.readAsDataURL(file);
            }
          });
        }
      }
    }

    function saveMedicines() {
      let num = document.getElementById('numMedicines').value;
      let medicines = [];
      
      for (let i = 1; i <= num; i++) {
        medicines.push({
          name: document.getElementById(`medicine${i}`).value,
          dosage: document.getElementById(`dosage${i}`).value,
          interval: document.getElementById(`interval${i}`).value
          // Note: images are not saved to localStorage (only text is stored)
        });
      }

      localStorage.setItem("medicines", JSON.stringify(medicines));
      alert("✅ Medicines saved successfully!");
      window.location.href = "medicines.html";
    }