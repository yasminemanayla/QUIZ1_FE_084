
    document.getElementById("formBooking").addEventListener("submit", function(event) {
    event.preventDefault(); 

    let nama = document.getElementById("nama").value; 
    let diskon = document.querySelector("input[name='diskon']:checked")?.value; 
    let tempat = document.getElementById("tempat").value; 
    let waktu = document.getElementById("waktu").value;
    let harga = document.getElementById("harga").value
    let jumlah = document.getElementById("jumlah").value


    // if (diskon = "Member"){
    //     subtotal = harga * jumlah;
    //     potongan = subtotal * 0.1;
    //     totalBayar = subtotal - potongan;
    // }else if("Non-Member"){
    //     totalBayar = harga * jumlah;
    // }

    if (!diskon) {
        alert("Harap pilih jenis member!");
        return;
    }

    if (!tempat) {
        alert("Harap pilih lapangan!");
        return;
    }

    if (!waktu) {
        alert("Harap pilih tanggal booking!");
        return;
    }

    if (!harga) {
        alert("Harap isi harga!");
        return;
    }

    if (!jumlah) {
        alert("Harap isi jumlah jam!");
        return;
    }



    const subtotal = harga * jumlah;
    const isMember = document.querySelector('input[name="diskon"]:checked')?.value === 'Member';
    const potongan = isMember ? subtotal * 0.05 : 0; //jika true akan menjalankan kode kiri, jika false akan menjalankan kode kanan
    const totalBayar = subtotal - potongan;

    let output = `
        Data Booking Lapangan:
        Nama: ${nama}
        Status Member: ${diskon} 
        Lapangan: ${tempat} 
        Tanggal Booking : ${waktu}
        Total Bayar : Rp ${totalBayar}`;

    // document.getElementById("hasil").innerHTML = output;
    alert(output); 
    
    }
);