document.addEventListener('DOMContentLoaded', () => {
    
    if (document.getElementById('greeting')) {
        const name = prompt('Masukkan nama kamu:') || 'Guest'; 
        document.getElementById('greeting').textContent = `Hi ${name}, Welcome To Website`;
    }

    
    const currentTimeEl = document.getElementById('current-time');
    if (currentTimeEl) {
        currentTimeEl.textContent = `Current Time: ${new Date().toString()}`;
    }

    
    const form = document.getElementById('message-form');
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault(); 
            const name = document.getElementById('name').value;
            const birthdate = document.getElementById('birthdate').value;
            const gender = document.querySelector('input[name="gender"]:checked')?.value;
            const message = document.getElementById('message').value;

            if (!name || !birthdate || !gender || !message) {
                alert('Isi semua field!');
                return;
            }

            
            const result = document.querySelector('.form-result');
            result.innerHTML = `
                <p id="current-time">Current Time: ${new Date().toString()}</p>
                <p>Nama: ${name}</p>
                <p>Tanggal Lahir: ${birthdate.split('-').reverse().join('/')}</p> <!-- Format dd/mm/yyyy -->
                <p>Jenis Kelamin: ${gender}</p>
                <p>Pesan: ${message}</p>
            `;
            form.reset(); 
        });
    }
});