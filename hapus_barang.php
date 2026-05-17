<?php

header("Content-Type: application/json");
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: DELETE");
header("Access-Control-Allow-Headers: Content-Type");

include "koneksi.php";

$data = json_decode(
    file_get_contents("php://input"),
    true
);

$id = $data['id'];

$query = "DELETE FROM barang WHERE id='$id'";

if(mysqli_query($conn, $query)){

    echo json_encode([
        "status" => "success",
        "message" => "Barang berhasil dihapus"
    ]);

} else {

    echo json_encode([
        "status" => "error",
        "message" => "Gagal menghapus barang"
    ]);

}

?>