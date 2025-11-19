<?php
require_once '../config/database.php';

try {
    // Insert sample data if needed
    $stmt = $pdo->prepare("
        INSERT INTO jadwal_kuliah (hari, waktu_mulai, waktu_selesai, mata_kuliah, dosen, ruangan, kategori) 
        VALUES (?, ?, ?, ?, ?, ?, ?)
    ");
    
    // Sample data - you can add more if using database
    $sampleData = [
        ['senin', '08:00', '10:00', 'Praktik Analisis & Desain PL', 'TFQ', 'LAB-6', 'kuliah'],
        ['senin', '10:00', '12:00', 'Metode & Model Pengembangan PL', 'RIZ', 'LAB-6', 'kuliah']
    ];
    
    foreach ($sampleData as $data) {
        $stmt->execute($data);
    }
    
    echo "Data inserted successfully!";
    
} catch(PDOException $e) {
    echo "Error: " . $e->getMessage();
}
?>