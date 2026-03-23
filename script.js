let entries = {};

// 1. Setup - Cursor starts in Quantity when page opens
window.onload = function() {
    const qtyInput = document.getElementById('qty');
    if (qtyInput) qtyInput.focus();
};

// 2. Logic to Add Data to Table
function addEntry() {
    const qtyInput = document.getElementById('qty');
    const rateInput = document.getElementById('rate');
    
    const q = parseFloat(qtyInput.value);
    const r = parseFloat(rateInput.value);

    if (!isNaN(q) && !isNaN(r)) {
        if (entries[r]) {
            entries[r].qty += q;
        } else {
            entries[r] = { qty: q, isChecked: false };
        }
        
        // Clear input boxes for next entry
        qtyInput.value = '';
        rateInput.value = '';
        
        // Return focus to Quantity box
        qtyInput.focus();
        render();
    }
}

// 3. KEYBOARD CONTROL (Jump and Add)
document.onkeydown = function(e) {
    const qtyInput = document.getElementById('qty');
    const rateInput = document.getElementById('rate');

    if (e.key === 'Enter') {
        e.preventDefault(); // Stop page from refreshing
        
        // If in Quantity, jump to Rate
        if (document.activeElement === qtyInput) {
            if (qtyInput.value !== "") {
                rateInput.focus();
            }
        } 
        // If in Rate, Add Entry and jump to Quantity
        else if (document.activeElement === rateInput) {
            if (rateInput.value !== "") {
                addEntry();
                qtyInput.focus();
            }
        }
    }

    if (e.key === 'Backspace') {
        // Jump back to Qty if Rate is empty
        if (document.activeElement === rateInput && rateInput.value === "") {
            e.preventDefault(); 
            qtyInput.focus();
        }
    }
};

// 4. Table Functions
function toggleCheck(rate) {
    entries[rate].isChecked = !entries[rate].isChecked;
    render();
}

function removeEntry(rate) {
    if(confirm("Delete this?")) {
        delete entries[rate];
        render();
    }
}

function clearAll() {
    if(confirm("Clear everything?")) {
        entries = {};
        document.getElementById('qty').value = '';
        document.getElementById('rate').value = '';
        render();
        document.getElementById('qty').focus();
    }
}

// 5. Drawing the Table
function render() {
    const tableBody = document.getElementById('tableBody');
    const totalQtyDisp = document.getElementById('totalQty');
    const totalAmtDisp = document.getElementById('totalAmt');
    tableBody.innerHTML = '';
    let grandQty = 0;
    let grandAmt = 0;
    
    const sortedRates = Object.keys(entries).sort((a, b) => b - a);
    
    sortedRates.forEach(r => {
        const item = entries[r];
        const rateVal = parseFloat(r);
        const rowTotal = item.qty * rateVal;
        grandQty += item.qty;
        grandAmt += rowTotal;
        
        const row = document.createElement('tr');
        if (item.isChecked) row.className = 'checked-row';
        row.innerHTML = `
            <td>${item.qty}</td>
            <td>${rateVal}</td>
            <td>${rowTotal.toFixed(2)}</td>
            <td><div class="check-box" onclick="toggleCheck('${r}')"></div></td>
            <td><button class="del-btn" onclick="removeEntry('${r}')">Del</button></td>
        `;
        tableBody.appendChild(row);
    });
    totalQtyDisp.innerText = grandQty;
    totalAmtDisp.innerText = grandAmt.toFixed(2);
}