// Minimal Chart.js helpers and demo datasets for the prototype
(function(){
  const hasCanvas = id => !!document.getElementById(id);

  function makeGradient(ctx, color1, color2) {
    const g = ctx.createLinearGradient(0,0,0,240);
    g.addColorStop(0, color1);
    g.addColorStop(1, color2);
    return g;
  }

  function lineChart(id, labels, data, color) {
    const el = document.getElementById(id);
    if (!el) return;
    const ctx = el.getContext('2d');
    const g = makeGradient(ctx, color.replace('1)', '0.3)'), color.replace('1)', '0)'));
    // eslint-disable-next-line no-undef
    return new Chart(ctx, {
      type: 'line',
      data: { labels, datasets: [{
        label: 'Usage', data,
        borderColor: color, backgroundColor: g,
        fill: true, tension: 0.35, pointRadius: 0
      }]},
      options: { responsive: true, plugins: { legend: { display: false } }, scales: { x: { grid: { color: 'rgba(255,255,255,0.06)' } }, y: { grid: { color: 'rgba(255,255,255,0.06)' } } } }
    });
  }

  function barChart(id, labels, data, color) {
    const el = document.getElementById(id);
    if (!el) return;
    const ctx = el.getContext('2d');
    // eslint-disable-next-line no-undef
    return new Chart(ctx, {
      type: 'bar',
      data: { labels, datasets: [{ label: 'Items', data, backgroundColor: color }]},
      options: { responsive: true, plugins: { legend: { display: false } }, scales: { x: { grid: { display: false } }, y: { grid: { color: 'rgba(255,255,255,0.06)' } } } }
    });
  }

  // Utility: quick CSV download
  function downloadCsv(filename, rows) {
    const csv = rows.map(r => r.map(v => `"${String(v).replace(/"/g, '""')}"`).join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url; a.download = filename; a.style.display = 'none';
    document.body.appendChild(a); a.click();
    setTimeout(() => { document.body.removeChild(a); URL.revokeObjectURL(url); }, 0);
  }

  // Page initializers
  document.addEventListener('DOMContentLoaded', () => {
    // Admin Dashboard charts
    if (hasCanvas('consumptionTrend')) {
      lineChart('consumptionTrend', ['Mon','Tue','Wed','Thu','Fri','Sat','Sun'], [120,150,130,180,160,140,170], 'rgba(108,139,255,1)');
    }
    if (hasCanvas('inventoryBars')) {
      barChart('inventoryBars', ['Tea','Coffee','Sugar','Snacks','Milk','Cups'], [35,20,15,40,18,60], 'rgba(46,230,166,0.8)');
    }

    // Vendor Dashboard chart
    if (hasCanvas('poTrend')) {
      lineChart('poTrend', ['W1','W2','W3','W4'], [5,8,6,9], 'rgba(154,108,255,1)');
    }

    // Vendor Sales chart
    if (hasCanvas('salesTrend')) {
      lineChart('salesTrend', ['9:00','10:00','11:00','12:00','13:00','14:00'], [180,220,260,230,210,240], 'rgba(46,230,166,1)');
    }

    // Reports chart
    if (hasCanvas('costTrend')) {
      lineChart('costTrend', ['Jan','Feb','Mar','Apr','May','Jun'], [12,14,13,16,18,17], 'rgba(255,214,108,1)');
    }

    // Price Management actions (Vendor)
    const savePricesBtn = document.getElementById('savePrices');
    const resetPricesBtn = document.getElementById('resetPrices');
    if (savePricesBtn) {
      savePricesBtn.addEventListener('click', () => {
        const inputs = Array.from(document.querySelectorAll('.price-input'));
        const changes = inputs.map(inp => ({ item: inp.dataset.item, price: Number(inp.value).toFixed(2) }));
        // Prototype: show confirmation and set defaultValue to saved price
        alert('Prices saved for: \n' + changes.map(c => `${c.item}: ₹${c.price}`).join('\n'));
        inputs.forEach(inp => { inp.defaultValue = String(Number(inp.value).toFixed(2)); });
      });
    }
    if (resetPricesBtn) {
      resetPricesBtn.addEventListener('click', () => {
        document.querySelectorAll('.price-input').forEach(inp => { inp.value = inp.defaultValue; });
      });
    }

    // Invoice CSV generation (Vendor)
    const genInvoiceCsvBtn = document.getElementById('genInvoiceCsv');
    if (genInvoiceCsvBtn) {
      genInvoiceCsvBtn.addEventListener('click', () => {
        const from = (document.getElementById('invFrom') || {}).value || '';
        const to = (document.getElementById('invTo') || {}).value || '';
        const vendor = (document.getElementById('invVendor') || {}).value || 'Vendor';
        const rows = [
          ['Invoice #','Vendor','From','To','Item','Qty','Unit Price','Amount'],
          ['INV-1001', vendor, from, to, 'Tea (cup)', '220', '10.00', '2200.00'],
          ['INV-1001', vendor, from, to, 'Coffee (cup)', '160', '15.00', '2400.00'],
          ['INV-1001', vendor, from, to, 'Cookies (pack)', '90', '20.00', '1800.00'],
          ['TOTAL','','','', '', '', '', '6400.00']
        ];
        const file = `invoice_${vendor}_${from || 'start'}_${to || 'end'}.csv`;
        downloadCsv(file, rows);
      });
    }

    // Monthly Invoice CSV (Vendor)
    const genMonthlyInvoiceBtn = document.getElementById('genMonthlyInvoice');
    if (genMonthlyInvoiceBtn) {
      genMonthlyInvoiceBtn.addEventListener('click', () => {
        const now = new Date();
        const first = new Date(now.getFullYear(), now.getMonth(), 1);
        const last = new Date(now.getFullYear(), now.getMonth() + 1, 0);
        const from = first.toISOString().slice(0,10);
        const to = last.toISOString().slice(0,10);
        const vendor = (document.getElementById('invVendor') || {}).value || 'Vendor';
        const rows = [
          ['Invoice #','Vendor','From','To','Item','Qty','Unit Price','Amount'],
          ['INV-MONTH', vendor, from, to, 'Tea (cup)', '220', '10.00', '2200.00'],
          ['INV-MONTH', vendor, from, to, 'Coffee (cup)', '160', '15.00', '2400.00'],
          ['INV-MONTH', vendor, from, to, 'Cookies (pack)', '90', '20.00', '1800.00'],
          ['TOTAL','','','', '', '', '', '6400.00']
        ];
        const ym = `${now.getFullYear()}-${String(now.getMonth()+1).padStart(2,'0')}`;
        const file = `invoice_${vendor}_${ym}.csv`;
        downloadCsv(file, rows);
      });
    }

    // Reports exports
    const repExportCsv = document.getElementById('repExportCsv');
    if (repExportCsv) {
      repExportCsv.addEventListener('click', () => {
        const from = (document.getElementById('repFrom') || {}).value || '';
        const to = (document.getElementById('repTo') || {}).value || '';
        const dept = (document.getElementById('repDept') || {}).value || 'All Departments';
        const vendor = (document.getElementById('repVendor') || {}).value || 'All Vendors';
        const rows = [
          ['From','To','Department','Vendor'],
          [from, to, dept, vendor],
          [],
          ['Item','Qty','Cost'],
          ['Tea Bags','1240','6200'],
          ['Coffee Beans','860','12900'],
          ['Cookies','1020','4050']
        ];
        const file = `report_${from || 'start'}_${to || 'end'}.csv`;
        downloadCsv(file, rows);
      });
    }

    const repExportPdf = document.getElementById('repExportPdf');
    if (repExportPdf) {
      repExportPdf.addEventListener('click', () => {
        alert('PDF export is mocked in this prototype. In production, integrate a server or client library (e.g., jsPDF).');
      });
    }

    // Log Consumption screen handlers (Admin)
    const personType = document.getElementById('personType');
    const employeeInput = document.getElementById('employeeInput');
    const itemInput = document.getElementById('itemInput');
    const qtyInput = document.getElementById('qtyInput');
    const dateTimeInput = document.getElementById('dateTimeInput');
    const paymentInput = document.getElementById('paymentInput');
    const addEntryBtn = document.getElementById('addEntry');
    const updateEntryBtn = document.getElementById('updateEntry');
    const clearEntryBtn = document.getElementById('clearEntry');
    const tableBody = document.getElementById('consumptionBody');

    // Only activate on the Log Consumption page
    if (addEntryBtn && tableBody) {
      let rows = Array.from(tableBody.querySelectorAll('tr')).map(tr => trToObj(tr));
      let editIndex = -1;

      function trToObj(tr){
        const tds = tr.querySelectorAll('td');
        return {
          dateTime: tds[0].textContent.trim(),
          person: tds[1].textContent.trim(),
          type: tds[2].textContent.trim(),
          item: tds[3].textContent.trim(),
          qty: tds[4].textContent.trim(),
          payment: tds[5].textContent.trim(),
          status: tds[6].innerText.trim() || 'Recorded'
        };
      }

      function render(){
        tableBody.innerHTML = rows.map((r, idx) => `
          <tr data-idx="${idx}">
            <td>${r.dateTime}</td>
            <td>${r.person}</td>
            <td>${r.type}</td>
            <td>${r.item}</td>
            <td>${r.qty}</td>
            <td>${r.payment}</td>
            <td><span class="row-badge ${r.status.includes('Low') ? 'warn' : 'success'}">${r.status}</span></td>
            <td><button class="button ghost" data-action="edit">Edit</button> <button class="button ghost" data-action="delete">Delete</button></td>
          </tr>
        `).join('');
      }

      function clearForm(){
        personType.value = 'Employee';
        employeeInput.value = '';
        itemInput.value = '';
        qtyInput.value = '1';
        dateTimeInput.value = '';
        paymentInput.value = 'Cashless';
        editIndex = -1;
        updateEntryBtn.style.display = 'none';
        addEntryBtn.style.display = 'inline-block';
      }

      function getNowLocal(){
        const d = new Date();
        d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
        return d.toISOString().slice(0,16); // yyyy-mm-ddThh:mm
      }

      addEntryBtn.addEventListener('click', () => {
        const person = (employeeInput.value || '').trim();
        const item = (itemInput.value || '').trim();
        const qty = Number(qtyInput.value || '1');
        const dt = dateTimeInput.value ? dateTimeInput.value.replace('T',' ') : getNowLocal().replace('T',' ');
        if (!person || !item || qty <= 0) { alert('Please fill Person, Item, and Quantity > 0'); return; }
        rows.unshift({
          dateTime: dt,
          person,
          type: personType.value,
          item,
          qty: String(qty),
          payment: paymentInput.value,
          status: 'Recorded'
        });
        render();
        clearForm();
      });

      updateEntryBtn.addEventListener('click', () => {
        if (editIndex < 0) return;
        const person = (employeeInput.value || '').trim();
        const item = (itemInput.value || '').trim();
        const qty = Number(qtyInput.value || '1');
        const dt = dateTimeInput.value ? dateTimeInput.value.replace('T',' ') : rows[editIndex].dateTime;
        rows[editIndex] = {
          dateTime: dt,
          person,
          type: personType.value,
          item,
          qty: String(qty),
          payment: paymentInput.value,
          status: rows[editIndex].status || 'Recorded'
        };
        render();
        clearForm();
      });

      clearEntryBtn.addEventListener('click', clearForm);

      tableBody.addEventListener('click', (e) => {
        const btn = e.target.closest('button');
        if (!btn) return;
        const tr = btn.closest('tr');
        const idx = Number(tr.getAttribute('data-idx'));
        if (btn.dataset.action === 'delete') {
          rows.splice(idx, 1);
          render();
          clearForm();
        } else if (btn.dataset.action === 'edit') {
          const r = rows[idx];
          editIndex = idx;
          personType.value = r.type;
          employeeInput.value = r.person;
          itemInput.value = r.item;
          qtyInput.value = r.qty;
          // Convert "yyyy-mm-dd hh:mm" to input type datetime-local
          dateTimeInput.value = r.dateTime.replace(' ', 'T');
          paymentInput.value = r.payment;
          addEntryBtn.style.display = 'none';
          updateEntryBtn.style.display = 'inline-block';
        }
      });
    }

    // Settings/Profile handlers
    const changePasswordBtn = document.getElementById('changePasswordBtn');
    const currentPwd = document.getElementById('currentPwd');
    const newPwd = document.getElementById('newPwd');
    const confirmPwd = document.getElementById('confirmPwd');
    const accountMsg = document.getElementById('accountMsg');
    const enable2fa = document.getElementById('enable2fa');
    const setup2fa = document.getElementById('setup2fa');

    if (changePasswordBtn) {
      changePasswordBtn.addEventListener('click', () => {
        if (!currentPwd.value || !newPwd.value || !confirmPwd.value) {
          accountMsg.textContent = 'Please complete all password fields.';
          return;
        }
        if (newPwd.value.length < 8) {
          accountMsg.textContent = 'New password must be at least 8 characters.';
          return;
        }
        if (newPwd.value !== confirmPwd.value) {
          accountMsg.textContent = 'New password and confirmation do not match.';
          return;
        }
        accountMsg.textContent = 'Password updated successfully (prototype).';
        currentPwd.value = newPwd.value = confirmPwd.value = '';
      });
    }

    if (setup2fa) {
      setup2fa.addEventListener('click', () => {
        alert('2FA setup is mocked in this prototype. In production, display a QR and verify TOTP.');
        if (enable2fa) enable2fa.checked = true;
      });
    }

    // Preferences
    const savePrefs = document.getElementById('savePrefs');
    const prefsMsg = document.getElementById('prefsMsg');
    const prefTheme = document.getElementById('prefTheme');
    const prefCurrency = document.getElementById('prefCurrency');
    const prefTimezone = document.getElementById('prefTimezone');
    const notifEmail = document.getElementById('notifEmail');
    const notifSms = document.getElementById('notifSms');
    const notifPush = document.getElementById('notifPush');

    if (savePrefs) {
      try {
        // Load saved prefs for initial state
        const saved = JSON.parse(localStorage.getItem('op_prefs') || '{}');
        if (saved.theme) prefTheme.value = saved.theme;
        if (saved.currency) prefCurrency.value = saved.currency;
        if (saved.timezone) prefTimezone.value = saved.timezone;
        if (saved.notifs) {
          notifEmail.checked = !!saved.notifs.email;
          notifSms.checked = !!saved.notifs.sms;
          notifPush.checked = !!saved.notifs.push;
        }
      } catch(e) {}

      savePrefs.addEventListener('click', () => {
        const data = {
          theme: prefTheme.value,
          currency: prefCurrency.value,
          timezone: prefTimezone.value,
          notifs: { email: notifEmail.checked, sms: notifSms.checked, push: notifPush.checked }
        };
        try {
          localStorage.setItem('op_prefs', JSON.stringify(data));
          prefsMsg.textContent = 'Preferences saved.';
        } catch(e) {
          prefsMsg.textContent = 'Unable to save preferences in this environment.';
        }
      });
    }

    // Profile save (mock)
    const saveProfileBtn = document.getElementById('saveProfileBtn');
    if (saveProfileBtn) {
      saveProfileBtn.addEventListener('click', () => {
        alert('Profile saved (prototype). Connect to backend to persist.');
      });
    }
  });
})();
