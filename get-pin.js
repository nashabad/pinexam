<?php
// 🔒 Samakan dengan aplikasi Android
$secret = "CBT2026@Pandita";

// ⏱ Interval 30 menit (1800 detik)
$interval_seconds = 30 * 60;
$current_time = time();
$interval = floor($current_time / $interval_seconds);

// 🔑 Generate PIN
$raw = $secret . $interval;
$hash = hash('sha256', $raw);
$numbers = preg_replace('/[^0-9]/', '', $hash);
$password = substr($numbers, 0, 6);

// 🕒 Hitung kapan PIN berikutnya akan berubah
$next_change = ($interval + 1) * $interval_seconds;
date_default_timezone_set('Asia/Jakarta');
$waktu_berubah = date('H:i', $next_change);
?>
<!DOCTYPE html>
<html>
<head>
    <title>Password Pengawas CBT</title>
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <style>
        body {
            font-family: 'Segoe UI', sans-serif;
            text-align: center;
            margin-top: 50px;
            background: #e9ecef;
        }
        .box {
            background: white;
            padding: 30px;
            margin: auto;
            width: 320px;
            border-radius: 15px;
            box-shadow: 0 4px 15px rgba(0,0,0,0.1);
        }
        #running-clock {
            font-size: 1.5em;
            font-weight: bold;
            color: #555;
            margin-bottom: 20px;
            display: block;
        }
        .pass {
            font-size: 54px;
            font-weight: bold;
            color: #d32f2f;
            letter-spacing: 5px;
            margin: 10px 0;
        }
        .info-expired {
            color: #ff9800;
            font-weight: bold;
            font-size: 0.9em;
            background: #fff3e0;
            padding: 5px;
            border-radius: 5px;
        }
        .btn-refresh {
            margin-top: 25px;
            padding: 12px 25px;
            font-size: 16px;
            color: white;
            background-color: #007bff;
            border: none;
            border-radius: 8px;
            cursor: pointer;
            text-decoration: none;
            display: inline-block;
        }
    </style>
</head>
<body>

<div class="box">
    <!-- Jam Berjalan di Atas -->
    <div id="running-clock">00:00:00</div>

    <h2 style="font-size: 1.1em; color: #333; margin-bottom: 5px;">PIN AKTIF</h2>
    
    <div class="pass"><?php echo $password; ?></div>
    
    <!-- Keterangan kapan berubah -->
    <div class="info-expired">
        PIN akan berubah pada pukul: <?php echo $waktu_berubah; ?> WIB
    </div>

    <a href="javascript:location.reload();" class="btn-refresh">🔄 Refresh Halaman</a>
</div>

<script>
    function updateClock() {
        const now = new Date();
        const hours = String(now.getHours()).padStart(2, '0');
        const minutes = String(now.getMinutes()).padStart(2, '0');
        const seconds = String(now.getSeconds()).padStart(2, '0');
        
        document.getElementById('running-clock').textContent = hours + ":" + minutes + ":" + seconds + " WIB";
    }

    // Update jam setiap 1 detik
    setInterval(updateClock, 1000);
    updateClock(); // Jalankan langsung saat load
</script>

</body>
</html>