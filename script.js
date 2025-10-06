 function checkPalindrome() {
            const input = document.querySelector("#check");
            const result = document.querySelector("#result");
            let string = input.value.toUpperCase().trim();
            
            // Remove result classes
            result.classList.remove('show', 'success', 'error');
            
            if (string === '') {
                result.textContent = "⚠️ Please enter a word or phrase";
                result.classList.add('show', 'error');
                return;
            }
            
            let reversed_string = "";
            for (let i = string.length - 1; i >= 0; i--) {
                reversed_string += string.charAt(i);
            }
            
            setTimeout(() => {
                if (string === reversed_string) {
                    result.textContent = `✓ Yes! "${input.value}" is a palindrome`;
                    result.classList.add('show', 'success');
                } else {
                    result.textContent = `✗ No, "${input.value}" is not a palindrome`;
                    result.classList.add('show', 'error');
                }
            }, 100);
        }
        
        // Allow Enter key to submit
        document.querySelector("#check").addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                checkPalindrome();
            }
        });