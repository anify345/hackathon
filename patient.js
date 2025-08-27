 function createFields() {

      const form = document.getElementById('medicineForm');

      form.innerHTML = "";

      let num = document.getElementById('numMedicines').value;


      if(num > 0) {

        for(let i = 1; i <= num; i++) {

          form.innerHTML += `

            <div class="medicine-card">

              <h3>Medicine ${i}</h3>

              <label>Medicine Name:</label>

              <input type="text" id="medicine${i}" required>

              <label>Dosage:</label>

              <input type="text" id="dosage${i}" required>

              <label>Time Interval (hours):</label>

              <input type="number" id="interval${i}" required>

            </div>

          `;

        }

        form.innerHTML += `<button type="button" onclick="saveMedicines()">Save Medicines</button>`;

      }

    }


    function saveMedicines() {

      let num = document.getElementById('numMedicines').value;

      let medicines = [];


      for(let i = 1; i <= num; i++) {

        medicines.push({

          name: document.getElementById(`medicine${i}`).value,

          dosage: document.getElementById(`dosage${i}`).value,

          interval: document.getElementById(`interval${i}`).value

        });

      }

      localStorage.setItem("medicines", JSON.stringify(medicines));

      alert("✅ Medicines saved successfully!");

      window.location.href = "medicines.html";

    }