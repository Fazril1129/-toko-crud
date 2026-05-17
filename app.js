// MENAMPILKAN DATA
async function ambilDataBarang() {

    try {

        const response = await fetch(
            "http://localhost/toko/api-toko/get_barang.php"
        );

        const hasil = await response.json();

        let barisHTML = "";

        if (hasil.status === "success") {

            hasil.data.forEach(barang => {

                barisHTML += `
                <tr class="border-b border-gray-200">

                    <td class="border p-2">
                        ${barang.id}
                    </td>

                    <td class="border p-2">
                        ${barang.nama_barang}
                    </td>

                    <td class="border p-2">
                        ${barang.harga}
                    </td>

                    <td class="border p-2">
                        ${barang.stok}
                    </td>

                    <td class="border p-2 flex gap-2">

                        <button
                            onclick="editBarang(
                                '${barang.id}',
                                '${barang.nama_barang}',
                                '${barang.harga}',
                                '${barang.stok}'
                            )"
                            class="bg-yellow-500 text-white px-3 py-1 rounded"
                        >
                            Edit
                        </button>

                        <button
                            onclick="hapusBarang('${barang.id}')"
                            class="bg-red-500 text-white px-3 py-1 rounded"
                        >
                            Hapus
                        </button>

                    </td>

                </tr>
                `;

            });

            document.getElementById("table-barang").innerHTML = barisHTML;

        }

    } catch (error) {

        console.log("Gagal mengambil data", error);

    }

}

// EDIT BARANG
function editBarang(id, nama, harga, stok) {

    document.getElementById("id_barang").value = id;

    document.getElementById("nama_barang").value = nama;

    document.getElementById("harga").value = harga;

    document.getElementById("stok").value = stok;

}

// SIMPAN / UPDATE
async function simpanBarang() {

    const id = document.getElementById("id_barang").value;

    const nama_barang = document.getElementById("nama_barang").value;

    const harga = document.getElementById("harga").value;

    const stok = document.getElementById("stok").value;

    const data = {
        id,
        nama_barang,
        harga,
        stok
    };

    try {

        // UPDATE
        if (id) {

            const response = await fetch(
                "http://localhost/toko/api-toko/edit_barang.php",
                {

                    method: "PUT",

                    headers: {
                        "Content-Type": "application/json"
                    },

                    body: JSON.stringify(data)

                }
            );

            const hasil = await response.json();

            alert(hasil.message);

        }

        // TAMBAH
        else {

            const response = await fetch(
                "http://localhost/toko/api-toko/tambah_barang.php",
                {

                    method: "POST",

                    headers: {
                        "Content-Type": "application/json"
                    },

                    body: JSON.stringify(data)

                }
            );

            const hasil = await response.json();

            alert(hasil.message);

        }

        // RESET FORM
        document.getElementById("id_barang").value = "";

        document.getElementById("nama_barang").value = "";

        document.getElementById("harga").value = "";

        document.getElementById("stok").value = "";

        ambilDataBarang();

    } catch (error) {

        console.log("Error :", error);

    }

}

// HAPUS BARANG
async function hapusBarang(id) {

    // KONFIRMASI
    const yakin = confirm(
        "Yakin ingin menghapus data ini?"
    );

    // BATAL HAPUS
    if (!yakin) {
        return;
    }

    try {

        const response = await fetch(
            "http://localhost/toko/api-toko/hapus_barang.php",
            {

                method: "DELETE",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify({
                    id: id
                })

            }
        );

        const hasil = await response.json();

        alert(hasil.message);

        ambilDataBarang();

    } catch (error) {

        console.log("Gagal menghapus data", error);

    }

}

// MENJALANKAN
ambilDataBarang();