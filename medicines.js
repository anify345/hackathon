 const medicines = JSON.parse(localStorage.getItem("medicines")) || [];
    const table = document.getElementById("medicinesTable");

    medicines.forEach(med => {
      const row = table.insertRow();
      row.insertCell(0).innerText = med.name;
      row.insertCell(1).innerText = med.dosage;
      row.insertCell(2).innerText = med.interval;
    });