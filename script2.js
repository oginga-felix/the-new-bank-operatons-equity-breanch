// --- DATA STORAGE (In a real system, this would be a secure server database) ---
        // Simple mock user data
        const mockAccount = {
          accountNumber: '324567',
          pin: '2345',
          name: 'John Doe',
          balance: 500.00
      };

      let currentMode = ''; // To track if we are depositing or withdrawing

      // --- CORE FUNCTIONS ---

      function updateBalanceDisplay() {
          document.getElementById('current-balance').textContent = mockAccount.balance.toFixed(2);
      }

      function showStatus(elementId, message, type) {
          const el = document.getElementById(elementId);
          el.textContent = message;
          el.className = type; // 'success', 'error', or 'info'
          el.style.display = 'block';
          setTimeout(() => { el.style.display = 'none'; }, 5000);
      }

      function handleLogin() {
          const accNo = document.getElementById('account-number').value.trim();
          const pin = document.getElementById('pin').value.trim();
          const statusEl = document.getElementById('status-message');
          
          // Clear previous message
          statusEl.style.display = 'none';

          if (accNo === mockAccount.accountNumber && pin === mockAccount.pin) {
              // Successful Login
              document.getElementById('login-section').style.display = 'none';
              document.getElementById('account-menu').style.display = 'block';
              document.getElementById('welcome-message').textContent = `Welcome, ${mockAccount.name}!`;
              updateBalanceDisplay();
          } else {
              // Failed Login
              showStatus('status-message', '❌ Login failed. Check your account number and PIN.', 'error');
          }
      }

      function handleLogout() {
          document.getElementById('account-menu').style.display = 'none';
          document.getElementById('login-section').style.display = 'block';
          document.getElementById('account-number').value = '';
          document.getElementById('pin').value = '';
          showStatus('status-message', '👋 You have successfully logged out.', 'info');
      }
      
      function showTransactionSection(mode) {
          currentMode = mode;
          document.getElementById('account-menu').style.display = 'none';
          document.getElementById('transaction-section').style.display = 'block';
          document.getElementById('transaction-amount').value = '';

          if (mode === 'deposit') {
              document.getElementById('transaction-heading').textContent = '💸 Deposit Funds';
              document.getElementById('transaction-button').textContent = 'Confirm Deposit';
          } else if (mode === 'withdraw') {
              document.getElementById('transaction-heading').textContent = '💳 Withdraw Funds';
              document.getElementById('transaction-button').textContent = 'Confirm Withdrawal';
          }
      }

      function goBackToMenu() {
          document.getElementById('transaction-section').style.display = 'none';
          document.getElementById('account-menu').style.display = 'block';
          document.getElementById('transaction-status').style.display = 'none';
      }

      function handleTransaction() {
          const amount = parseFloat(document.getElementById('transaction-amount').value);
          const statusEl = document.getElementById('transaction-status');
          
          // Basic Validation
          if (isNaN(amount) || amount <= 0) {
              showStatus('transaction-status', '❌ Please enter a valid, positive amount.', 'error');
              return;
          }

          if (currentMode === 'deposit') {
              // Deposit Logic
              mockAccount.balance += amount;
              showStatus('transaction-status', `✅ $${amount.toFixed(2)} deposited successfully!`, 'success');
          } else if (currentMode === 'withdraw') {
              // Withdrawal Logic
              if (amount > mockAccount.balance) {
                  showStatus('transaction-status', '🚫 Insufficient funds. Cannot complete withdrawal.', 'error');
                  return;
              }
              mockAccount.balance -= amount;
              showStatus('transaction-status', `✅ $${amount.toFixed(2)} withdrawn successfully!`, 'success');
          }

          // Update display and go back after a short delay
          updateBalanceDisplay();
          setTimeout(goBackToMenu, 2000);
      }

      // Initialize the balance display on load
      window.onload = updateBalanceDisplay;
    

      document.addEventListener('DOMContentLoaded', () => {
        const container = document.getElementById('animated-text');
        const textContent = container.textContent.trim();
        
        // Split the text into an array of words
        const words = textContent.split(/\s+/); 
        
        // Clear the original content
        container.innerHTML = ''; 

        const totalDuration = 4; // Total seconds for one full loop (matches CSS)
        const wordCount = words.length;

        words.forEach((word, index) => {
            // 1. Create a <span> for each word
            const span = document.createElement('span');
            // Use a non-breaking space after the word to prevent wrapping
            span.innerHTML = word + '&nbsp;'; 
            span.classList.add('word-wrapper');

            // 2. Calculate the delay for a staggered effect
            // Each word's delay is based on its index
            const delay = (totalDuration / wordCount) * index;
            
            // Set the calculated delay
            span.style.animationDelay = `${delay}s`;

            // 3. Append the new span to the container
            container.appendChild(span);
        });
    });


   


    const textString = "Welcome to Simple equity Bank online";
    const h2Element = document.getElementById('movingText');
    const containerWidth = 450; // Must match the CSS .bank-container width
    const movementDuration = 3000; // 3 seconds (must match CSS 'move-bank-text 3s')
    const charDisappearInterval = 100; // 100ms between letters disappearing

    // --- Step 1: Split the H2 text into individual <span> elements ---
    function splitText() {
        let htmlContent = '';
        for (let i = 0; i < textString.length; i++) {
            let char = textString[i];
            // Replace spaces with non-breaking space and wrap other characters in <span>
            if (char === ' ') {
                htmlContent += '&nbsp;';
            } else {
                htmlContent += `<span class="char" id="char-${i}">${char}</span>`;
            }
        }
        h2Element.innerHTML = htmlContent;
    }

    // --- Step 2: Animate letters to disappear one by one ---
    function startDisappearingEffect() {
        const characters = h2Element.querySelectorAll('.char');
        let totalDisappearTime = characters.length * charDisappearInterval;
        
        // Loop through each character and set a delayed timeout to fade it out
        characters.forEach((span, index) => {
            setTimeout(() => {
                span.classList.add('disappear');
            }, index * charDisappearInterval);
        });
        
        // After all letters have disappeared, wait a moment, then restart the entire cycle
        setTimeout(initAnimationCycle, totalDisappearTime + 500);
    }

    // --- Step 3: Trigger the left-to-right movement ---
    function startMovement() {
        // Force a reflow (browser repaint) to ensure the animation restarts cleanly
        h2Element.classList.remove('start-movement');
        void h2Element.offsetWidth; 
        h2Element.classList.add('start-movement');
    }

    // --- Step 4: The Main Loop Control ---
    function initAnimationCycle() {
        // 1. Prepare the text for a new cycle
        splitText();
        
        // 2. Start the movement animation
        startMovement();
        
        // 3. Set a timer to start the disappearance when the movement ends
        setTimeout(startDisappearingEffect, movementDuration);
    }

    // Start the continuous loop when the page loads
    initAnimationCycle();












    
    function updateClock() {
      const now = new Date();
  
      // Time: formatted as HH:MM:SS AM/PM
      const timeString = now.toLocaleTimeString('en-US', {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit'
      });
  
      // Date: formatted as Day, Month Date, Year
      const dateString = now.toLocaleDateString('en-US', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      });
  
      // Update the HTML element
      const clockElement = document.getElementById('wall-clock');
      clockElement.innerHTML = `${timeString}<span class="clock-date">${dateString}</span>`;
    }
  
    // 1. Run the function immediately to avoid a 1-second delay at load
    updateClock();
  
    // 2. Set the function to run every 1000 milliseconds (1 second) non-stop
    setInterval(updateClock, 1000);
  