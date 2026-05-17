<?php

header("Content-Type: application/json");
header("Access-Control-Allow-Origin: *");

include "koneksi.php";

$data = json_decode(
    file_get_contents("php://input"),
    true
);

$nama_barang = $data['nama_barang'];
$harga = $data['harga'];
$stok = $data['stok'];

$query = "INSERT INTO barang
          (nama_barang, harga, stok)
          VALUES
          ('$nama_barang','$harga','$stok')";

if(mysqli_query($conn, $query)){

    echo json_encode([
        "status" => "success",
        "message" => "Barang berhasil ditambahkan"
    ]);

} else {

    echo json_encode([
        "status" => "error",
        "message" => "Gagal menambahkan barang"
    ]);

}

?>