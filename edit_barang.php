<?php

header("Content-Type: application/json");
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: PUT");
header("Access-Control-Allow-Headers: Content-Type");

include "koneksi.php";

$data = json_decode(
    file_get_contents("php://input"),
    true
);

$id = $data['id'];

$nama_barang = $data['nama_barang'];

$harga = $data['harga'];

$stok = $data['stok'];

$query = "UPDATE barang
          SET
          nama_barang='$nama_barang',
          harga='$harga',
          stok='$stok'
          WHERE id='$id'";

if(mysqli_query($conn, $query)){

    echo json_encode([
        "status" => "success",
        "message" => "Barang berhasil diupdate"
    ]);

} else {

    echo json_encode([
        "status" => "error",
        "message" => "Gagal update barang"
    ]);

}

?>