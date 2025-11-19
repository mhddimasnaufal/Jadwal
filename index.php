<?php
require_once 'config/database.php';
require_once 'includes/functions.php';
?>

<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Jadwal Kuliah TRPL-3</title>
    <link rel="stylesheet" href="css/style.css">
    <link rel="stylesheet" href="css/animations.css">
</head>
<body>
    <?php include 'includes/header.php'; ?>
    
    <div class="container">
        <!-- Live Clock -->
        <div class="clock-container glass-effect fade-in">
            <div id="live-clock"></div>
        </div>

        <!-- Controls -->
        <div class="controls">
            <button class="btn btn-primary" onclick="alarmManager.requestNotificationPermission()">
                🔔 Izinkan Notifikasi
            </button>
            <button class="btn btn-success" onclick="enableAllAlarms()">
                ⚡ Aktifkan Semua Alarm
            </button>
            <button class="btn btn-danger" onclick="disableAllAlarms()">
                🔕 Matikan Semua Alarm
            </button>
        </div>

        <!-- Schedule Grid -->
        <div class="schedule-container" id="schedule-container">
            <?php
            $days = ['senin', 'selasa', 'rabu', 'kamis', 'jumat', 'sabtu', 'minggu'];
            
            foreach ($days as $day) {
                echo generateDaySchedule($day, $pdo);
            }
            ?>
        </div>
    </div>

    <?php include 'includes/footer.php'; ?>

    <script src="js/script.js"></script>
    <script src="js/alarm.js"></script>
    <script src="js/animations.js"></script>
    
    <script>
    // Additional control functions
    function enableAllAlarms() {
        document.querySelectorAll('.alarm-toggle').forEach(btn => {
            if (!btn.classList.contains('active')) {
                const scheduleId = btn.dataset.scheduleId;
                alarmManager.toggleAlarm(scheduleId, btn);
            }
        });
    }

    function disableAllAlarms() {
        document.querySelectorAll('.alarm-toggle').forEach(btn => {
            if (btn.classList.contains('active')) {
                const scheduleId = btn.dataset.scheduleId;
                alarmManager.toggleAlarm(scheduleId, btn);
            }
        });
    }

    // Auto-request notification permission on load
    window.addEventListener('load', function() {
        if ('Notification' in window && Notification.permission === 'default') {
            setTimeout(() => {
                alarmManager.requestNotificationPermission();
            }, 2000);
        }
    });
    </script>
</body>
</html>