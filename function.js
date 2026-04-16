const tombolWA = document.getElementById("WAbtn");
const tombolWA2 = document.getElementById("WAbtn2");
const keranjang1 = document.getElementById("keranjangBTN");
const orderForm = document.getElementById('orderForm');

// 1. Pengaman untuk Keranjang
if (keranjang1) {
    keranjang1.addEventListener("click", function(e) {
        e.preventDefault();
        alert("Mohon maaf, fitur ini sedang dalam tahap pengembangan. 🙏");
    });
}

// 2. Pengaman untuk tombol WA
if (tombolWA) {
    tombolWA.addEventListener("click", function (event) {
        const yakin = confirm("Anda akan diarahkan ke WhatsApp kami?");
        if (!yakin) {
            event.preventDefault();
        }
    });
}

// 3. FITUR ORDER 
if (orderForm) {
    orderForm.addEventListener('submit', function(e) {
        e.preventDefault();

        // Ambil data dari input
        const nama = document.getElementById('name').value;
        const hp = document.getElementById('phone').value;
        const produk = document.getElementById('product').value;
        const jumlah = document.getElementById('qty').value;
        const catatan = document.getElementById('notes').value;

        // Nomor tujuan (Gunakan format internasional tanpa tanda +)
        const nomorTujuan = "6282320868293"; 

        // Susun pesan
        const pesan = "Halo Black Smith Rizal,%0A" + 
                      "Saya mau pesan produk:%0A%0A" +
                      "*Nama:* " + nama + "%0A" +
                      "*No HP:* " + hp + "%0A" +
                      "*Produk:* " + produk + "%0A" +
                      "*Jumlah:* " + jumlah + " pcs%0A" +
                      "*Catatan:* " + catatan;

        // Buka WhatsApp
        window.open("https://wa.me/" + nomorTujuan + "?text=" + pesan, "_blank");
    });
}
