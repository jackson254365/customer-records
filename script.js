document.addEventListener('DOMContentLoaded', () => {
    if (document.getElementById('customer-form')) {
        const customerForm = document.getElementById('customer-form');
        const phoneNumberInput = document.getElementById('phone-number');
        const idNumberInput = document.getElementById('id-number');

        // Restrict input to only numbers for phone and ID fields
        phoneNumberInput.addEventListener('input', () => {
            phoneNumberInput.value = phoneNumberInput.value.replace(/[^0-9]/g, '');
        });

        idNumberInput.addEventListener('input', () => {
            idNumberInput.value = idNumberInput.value.replace(/[^0-9]/g, '');
        });

        customerForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const phoneNumber = phoneNumberInput.value;
            const idNumber = idNumberInput.value;
            let customers = JSON.parse(localStorage.getItem('customers')) || [];

            if (phoneNumber.length !== 10) {
                alert('Phone number must be exactly 10 digits.');
                return;
            }

            if (idNumber.length > 9) {
                alert('ID number must not be more than 9 digits.');
                return;
            }

            if (customers.some(customer => customer.phoneNumber === phoneNumber)) {
                alert('Phone number already exists.');
                return;
            }

            if (customers.some(customer => customer.idNumber === idNumber)) {
                alert('ID already exists.');
                return;
            }

            const newCustomer = {
                name: document.getElementById('name').value,
                idNumber: idNumber,
                phoneNumber: phoneNumber,
                service: document.getElementById('service').value,
                date: new Date().toLocaleDateString(),
                time: new Date().toLocaleTimeString()
            };

            customers.push(newCustomer);
            localStorage.setItem('customers', JSON.stringify(customers));

            customerForm.reset();
            window.location.href = 'report.html';
        });
    }

    if (document.getElementById('customer-table')) {
        const customerTable = document.getElementById('customer-table').getElementsByTagName('tbody')[0];
        let customers = JSON.parse(localStorage.getItem('customers')) || [];

        customers.forEach(customer => {
            const row = customerTable.insertRow();
            row.innerHTML = `
                <td>${customer.name}</td>
                <td>${customer.idNumber}</td>
                <td>${customer.phoneNumber}</td>
                <td>${customer.service}</td>
                <td>${customer.date}</td>
                <td>${customer.time}</td>
            `;
        });
    }
});