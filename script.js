
let Kadokun = "";

fetch("/config")
  .then(res => res.json())
  .then(data => {
    Kadokun = data.waNumber;
  });


document.addEventListener("DOMContentLoaded", () => {
   
    document.body.style.overflow = 'hidden'; 
    
    setTimeout(() => {
        const splash = document.getElementById('splash-screen');
        splash.classList.add('slide-up');
        
       
        setTimeout(() => {
            document.body.style.overflow = 'auto';
            splash.style.display = 'none';
        }, 600); 
    }, 1800); 
});


const themeToggleBtn = document.getElementById('theme-toggle');


if (localStorage.getItem('theme') === 'dark' || (!('theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
    document.documentElement.classList.add('dark');
    themeToggleBtn.innerText = '☀️';
} else {
    document.documentElement.classList.remove('dark');
    themeToggleBtn.innerText = '🌙';
}

themeToggleBtn.addEventListener('click', () => {
    document.documentElement.classList.toggle('dark');
    if (document.documentElement.classList.contains('dark')) {
        localStorage.setItem('theme', 'dark');
        themeToggleBtn.innerText = '☀️';
    } else {
        localStorage.setItem('theme', 'light');
        themeToggleBtn.innerText = '🌙';
    }
});

const orderModal = document.getElementById('order-modal');

function openModal(productName) {
    orderModal.classList.add('modal-active');
}

function closeModal() {
    orderModal.classList.remove('modal-active');
}


function openWA(textMsg) {
    const encodedText = encodeURIComponent(textMsg);
    window.open(`https://wa.me/${Kadokun}?text=${encodedText}`, '_blank');
}


function checkoutPanel() {
    const name = document.getElementById('order-name').value;
    const plan = document.getElementById('order-plan').value;

    if (!name) {
        alert("Nama/Username wajib diisi bosku!");
        return;
    }

  
    const waMessage = `Halo Admin Kadokun! 👋\n\nSaya ingin membeli layanan *Server Hosting (Panel Pterodactyl)*.\n\n*Detail Pesanan:*\n👤 Nama: ${name}\n📦 Spesifikasi: ${plan}\n💳 Metode Pembayaran: (QRIS/Dana/Gopay)\n\nMohon info total dan instruksi pembayarannya min. Terima kasih!`;
    
    
    closeModal();
    openWA(waMessage);
}
