// 1. CAPTURA: Obtenemos todos los elementos por su ID
        const nameInput = document.getElementById('nameInput');
        const jobInput = document.getElementById('jobInput');
        const colorPicker = document.getElementById('colorPicker');
        const fontPicker = document.getElementById('fontPicker');
        const darkModeBtn = document.getElementById('darkModeBtn');

        const displayName = document.getElementById('displayName');
        const displayJob = document.getElementById('displayJob');
        const card = document.getElementById('profileCard');
        const banner = document.getElementById('cardBanner');

        // 2. ESCUCHA Y REACCIÓN

        // Actualizar Nombre en tiempo real
        nameInput.addEventListener('input', (e) => {
            displayName.textContent = e.target.value || "Tu Nombre";
        });

        // Actualizar Cargo (Hack 1)
        jobInput.addEventListener('input', (e) => {
            displayJob.textContent = e.target.value || "Tu Profesión";
        });

        // Cambiar Color del Banner
        colorPicker.addEventListener('input', (e) => {
            banner.style.backgroundColor = e.target.value;
        });

        // Cambiar Fuente (Hack 2)
        fontPicker.addEventListener('change', (e) => {
            card.style.fontFamily = e.target.value;
        });

        // Modo Oscuro Total (Hack 3)
        darkModeBtn.addEventListener('click', () => {
            // Aplicar clase al body (toda la página)
            document.body.classList.toggle('dark-theme-body');
            
            // Aplicar clase a la tarjeta
            card.classList.toggle('dark-mode-card');

            // Cambiar el texto del botón dinámicamente
            if (document.body.classList.contains('dark-theme-body')) {
                darkModeBtn.textContent = "☀️ Activar Modo Claro";
                darkModeBtn.style.backgroundColor = "#f1c40f";
                darkModeBtn.style.color = "#333";
            } else {
                darkModeBtn.textContent = "🌙 Activar Modo Oscuro";
                darkModeBtn.style.backgroundColor = "#6366f1";
                darkModeBtn.style.color = "white";
            }
        });