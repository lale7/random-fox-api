/**
 * Script pentru interacțiunea cu Random Fox API
 */

// Selectarea elementelor din DOM
const foxImg = document.getElementById('fox-image');
const loader = document.getElementById('loader');
const refreshBtn = document.getElementById('refresh-btn');
const errorMsg = document.getElementById('error-display');
const statusSpan = document.getElementById('api-status');

/**
 * Funcția principală asincronă pentru obținerea datelor
 */
async function fetchRandomFox() {
    // Etapa 1: Pregătirea UI-ului pentru o nouă încărcare
    console.log("%c1. Inițiere proces: Curățare UI și afișare loader...", "color: blue; font-weight: bold;");
    
    errorMsg.style.display = 'none';
    foxImg.style.display = 'none';
    loader.style.display = 'block';
    
    refreshBtn.disabled = true;
    refreshBtn.innerText = "Se caută vulpea...";
    statusSpan.innerText = "În așteptare...";
    statusSpan.style.color = "#e67e22";

    try {
        // Etapa 2: Efectuarea cererii către API
        console.log("2. Fetch: Se trimite cererea către https://randomfox.ca/floof/");
        const response = await fetch('https://randomfox.ca/floof/');

        // Verificăm dacă răspunsul HTTP este de succes (cod 200)
        if (!response.ok) {
            throw new Error(`Eroare la server: Cod status ${response.status}`);
        }

        // Etapa 3: Conversia răspunsului în obiect JSON
        console.log("3. JSON: Se parsează fluxul de date...");
        const data = await response.json();
        console.log("Date primite de la API:", data);

        // Etapa 4: Afișarea datelor în pagină
        // 'data.image' este proprietatea returnată de Random Fox API
        foxImg.src = data.image;

        // Folosim evenimentul onload pentru a ne asigura că imaginea este descărcată complet
        foxImg.onload = () => {
            console.log("%c4. Succes: Imaginea a fost încărcată complet în browser.", "color: green; font-weight: bold;");
            
            loader.style.display = 'none';
            foxImg.style.display = 'block';
            
            statusSpan.innerText = "Conectat cu succes";
            statusSpan.style.color = "#27ae60";
            
            refreshBtn.disabled = false;
            refreshBtn.innerText = "Generează vulpe nouă";
        };

    } catch (error) {
        // Etapa 5: Gestionarea erorilor (rețea, server picat, etc.)
        console.error("%cEROARE: A intervenit o problemă pe parcursul procesului:", "color: red; font-weight: bold;");
        console.log("Detalii eroare:", error.message);

        loader.style.display = 'none';
        errorMsg.style.display = 'block';
        errorMsg.innerText = `Hopa! A apărut o eroare: ${error.message}`;
        
        statusSpan.innerText = "Eroare conexiune";
        statusSpan.style.color = "#c0392b";
        
        refreshBtn.disabled = false;
        refreshBtn.innerText = "Încearcă din nou";
    }
}

// Event Listener pentru buton
refreshBtn.addEventListener('click', fetchRandomFox);

// Lansăm o primă căutare automată când se încarcă pagina
window.addEventListener('DOMContentLoaded', () => {
    console.log("Aplicația a fost pornită.");
    fetchRandomFox();
});