<?php
function generateDaySchedule($day, $pdo) {
    $scheduleData = getScheduleData();
    $sholatData = getSholatData();
    
    if (!isset($scheduleData[$day])) {
        return '';
    }

    $dayTitle = ucfirst($day);
    $html = "<div class='day-card fade-in' data-day='$day'>";
    $html .= "<div class='day-header'>";
    $html .= "<h2 class='day-title'>$dayTitle</h2>";
    $html .= "</div>";
    
    // Add schedule items
    foreach ($scheduleData[$day] as $item) {
        $html .= generateScheduleItem($day, $item);
    }
    
    // Add sholat times
    foreach ($sholatData as $sholat) {
        $html .= generateSholatItem($sholat);
    }
    
    $html .= "</div>";
    
    return $html;
}

function generateScheduleItem($day, $item) {
    $time = $item['waktu'];
    $activity = $item['aktivitas'];
    $category = $item['kategori'];
    $scheduleId = $day . '|' . $time;
    
    $html = "<div class='schedule-item $category' data-schedule-id='$scheduleId'>";
    $html .= "<span class='time'>$time</span>";
    $html .= "<span class='activity'>$activity</span>";
    $html .= "<button class='alarm-toggle' data-schedule-id='$scheduleId' 
              onclick='alarmManager.toggleAlarm(\"$scheduleId\", this)'>🔕</button>";
    $html .= "<div class='current-time-indicator' style='display: none;'>⏰ SEKARANG</div>";
    $html .= "</div>";
    
    return $html;
}

function generateSholatItem($sholat) {
    $html = "<div class='schedule-item ibadah'>";
    $html .= "<span class='time'>{$sholat['waktu']}</span>";
    $html .= "<span class='activity'>{$sholat['nama']}</span>";
    $html .= "<span class='alarm-toggle'>🕌</span>";
    $html .= "</div>";
    
    return $html;
}

function getScheduleData() {
    return [
        'senin' => [
            ['waktu' => '08:00 - 10:00', 'aktivitas' => 'Praktik Analisis & Desain PL (TFQ)', 'kategori' => 'kuliah'],
            ['waktu' => '10:00 - 12:00', 'aktivitas' => 'Metode & Model Pengembangan PL (RIZ)', 'kategori' => 'kuliah'],
            ['waktu' => '12:00 - 17:00', 'aktivitas' => 'FREE TIME', 'kategori' => 'free'],
            ['waktu' => '16:00 - 17:00', 'aktivitas' => 'Olahraga', 'kategori' => 'olahraga'],
            ['waktu' => '19:00 - 20:00', 'aktivitas' => 'Eksfoliasi Wajah', 'kategori' => 'skincare']
        ],
        'selasa' => [
            ['waktu' => '08:00 - 11:00', 'aktivitas' => 'FREE TIME', 'kategori' => 'free'],
            ['waktu' => '08:00 - 10:00', 'aktivitas' => 'Olahraga Pagi', 'kategori' => 'olahraga'],
            ['waktu' => '11:00 - 14:00', 'aktivitas' => 'Bahasa Pemrograman Berorientasi Objek (MUS)', 'kategori' => 'kuliah'],
            ['waktu' => '14:00 - 15:00', 'aktivitas' => 'Istirahat & Makan Siang', 'kategori' => 'free'],
            ['waktu' => '15:00 - 17:00', 'aktivitas' => 'Basis Data (TFQ)', 'kategori' => 'kuliah'],
            ['waktu' => '19:00 - 20:00', 'aktivitas' => 'Masker Melembapkan', 'kategori' => 'skincare']
        ],
        'rabu' => [
            ['waktu' => '08:00 - 10:00', 'aktivitas' => 'FREE TIME', 'kategori' => 'free'],
            ['waktu' => '10:00 - 17:00', 'aktivitas' => 'Perintisan Bisnis (ALD)', 'kategori' => 'kuliah'],
            ['waktu' => '19:00 - 20:00', 'aktivitas' => 'Perawatan Rutin', 'kategori' => 'skincare']
        ],
        'kamis' => [
            ['waktu' => '08:00 - 14:00', 'aktivitas' => 'FREE TIME', 'kategori' => 'free'],
            ['waktu' => '09:00 - 11:00', 'aktivitas' => 'Olahraga Pagi', 'kategori' => 'olahraga'],
            ['waktu' => '14:00 - 17:00', 'aktivitas' => 'Perancangan Antarmuka Pengguna (TFQ)', 'kategori' => 'kuliah'],
            ['waktu' => '19:00 - 20:00', 'aktivitas' => 'Masker Menenangkan', 'kategori' => 'skincare']
        ],
        'jumat' => [
            ['waktu' => '08:00 - 10:00', 'aktivitas' => 'Etika Profesi (ICS)', 'kategori' => 'kuliah'],
            ['waktu' => '10:00 - 12:00', 'aktivitas' => 'Pemrograman Web Lanjut (MUS)', 'kategori' => 'kuliah'],
            ['waktu' => '12:00 - 13:00', 'aktivitas' => 'Sholat Jumat', 'kategori' => 'ibadah'],
            ['waktu' => '13:00 - 14:00', 'aktivitas' => 'Makan Siang', 'kategori' => 'free'],
            ['waktu' => '14:00 - 16:00', 'aktivitas' => 'Pancasila (ALD)', 'kategori' => 'kuliah'],
            ['waktu' => '16:00 - 17:00', 'aktivitas' => 'Olahraga Sore', 'kategori' => 'olahraga'],
            ['waktu' => '19:00 - 20:00', 'aktivitas' => 'Persiapan Ngedate', 'kategori' => 'agenda']
        ],
        'sabtu' => [
            ['waktu' => '08:00 - 17:00', 'aktivitas' => 'FREE TIME', 'kategori' => 'free'],
            ['waktu' => '10:00 - 11:00', 'aktivitas' => 'Olahraga Ringan', 'kategori' => 'olahraga'],
            ['waktu' => '19:00 - 22:00', 'aktivitas' => '💖 Ngedate Pacar', 'kategori' => 'agenda']
        ],
        'minggu' => [
            ['waktu' => '08:00 - 17:00', 'aktivitas' => 'FREE TIME', 'kategori' => 'free'],
            ['waktu' => '19:00 - 20:00', 'aktivitas' => 'Masker Nutrisi', 'kategori' => 'skincare']
        ]
    ];
}

function getSholatData() {
    return [
        ['nama' => 'Sholat Subuh', 'waktu' => '04:15 - 04:30'],
        ['nama' => 'Sholat Dzuhur', 'waktu' => '12:00 - 12:15'],
        ['nama' => 'Sholat Ashar', 'waktu' => '15:30 - 15:45'],
        ['nama' => 'Sholat Maghrib', 'waktu' => '18:00 - 18:15'],
        ['nama' => 'Sholat Isya', 'waktu' => '19:15 - 19:30']
    ];
}
?>