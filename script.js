// ==========================================
// CONFIGURATION
// ==========================================

// Optional: Discord webhook to log clicks (IP, user agent)
// Leave empty "" to disable logging
const WEBHOOK_URL = "";

// Where the "Claim" button redirects after the fake loading
// Set to a Rick Roll, a fake login page, or a real giveaway
const REDIRECT_URL = "https://www.youtube.com/watch?v=dQw4w9WgXcQ";

// ==========================================

const claimBtn = document.getElementById('claimBtn');
const spinner = document.getElementById('spinner');
const timerElement = document.getElementById('timer');

// 24-hour countdown timer (looks urgent)
let timeLeft = 24 * 60 * 60;

function updateTimer() {
    const hours = Math.floor(timeLeft / 3600);
    const minutes = Math.floor((timeLeft % 3600) / 60);
    const seconds = timeLeft % 60;
    
    timerElement.textContent = `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
    
    if (timeLeft > 0) {
        timeLeft--;
    } else {
        timerElement.textContent = "00:00:00";
        claimBtn.disabled = true;
        claimBtn.querySelector('.button-text').textContent = "Expired";
    }
}

setInterval(updateTimer, 1000);
updateTimer();

// Handle claim button click
claimBtn.addEventListener('click', async () => {
    // 1. Show loading state
    claimBtn.disabled = true;
    claimBtn.querySelector('.button-text').textContent = "Claiming...";
    spinner.classList.remove('hidden');

    // 2. Optional: Send a webhook log (IP, User-Agent)
    if (WEBHOOK_URL) {
        try {
            const payload = {
                content: `**New Nitro Claim**\n**User-Agent:** \`${navigator.userAgent}\``,
                username: "Nitro Gift Bot"
            };
            // Using a simple fetch to the webhook
            await fetch(WEBHOOK_URL, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            });
        } catch (e) {
            console.error("Webhook failed", e);
        }
    }

    // 3. Wait 2.5 seconds to simulate server processing
    setTimeout(() => {
        // 4. Redirect to the payload
        window.location.href = REDIRECT_URL;
    }, 2500);
});
