function updateClock() {
            const now = new Date();
            
            // Vaqtni olish
            let hours = String(now.getHours()).padStart(2, '0');
            let minutes = String(now.getMinutes()).padStart(2, '0');
            let seconds = String(now.getSeconds()).padStart(2, '0');
            
            // Soatni ekranga chiqarish
            document.getElementById('clock').textContent = `${hours}:${minutes}:${seconds}`;

            // Sanani chiqarish (O'zbek tilida)
            const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
            document.getElementById('date').textContent = now.toLocaleDateString('uz-UZ', options);
        }

        // Har 1 soniyada yangilash
        setInterval(updateClock, 1000);
        updateClock(); // Sahifa yuklanganda darhol ishga tushirish

        // Dark Mode funksiyasi
        function toggleMode() {
            const body = document.body;
            body.classList.toggle('dark');
            const btn = document.getElementById('modeBtn');
            
            if (body.classList.contains('dark')) {
                btn.textContent = '☀️';
                body.style.backgroundColor = "#111827"; // To'q fon
            } else {
                btn.textContent = '🌙';
                body.style.backgroundColor = "#f3f4f6"; // Och fon
            }
        }