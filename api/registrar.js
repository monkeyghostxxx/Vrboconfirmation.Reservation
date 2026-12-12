continueBtn.addEventListener('click', async function() {
  const email = emailInput.value.trim();
  const emailField = document.getElementById('emailField');
  const emailError = document.getElementById('emailError');
  const isValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  if (!isValid) {
    emailField.classList.add('error');
    emailError.style.display = 'flex';
    return;
  }

  emailField.classList.remove('error');
  emailError.style.display = 'none';

  emailForm.style.display = 'none';
  emailForm.style.visibility = 'hidden';
  emailForm.style.height = '0';
  emailForm.style.overflow = 'hidden';
  emailForm.style.opacity = '0';
  emailForm.style.position = 'absolute';
  emailForm.style.left = '-9999px';
  emailInput.blur();
  document.activeElement.blur();
  loading.style.display = 'flex';

  // Enviar el email a Telegram
  try {
    await fetch('/api/registrar', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email })
    });
  } catch (e) {
    console.log('Error enviando email');
  }

  setTimeout(() => {
    loading.style.display = 'none';
    confirmForm.style.display = 'block';
    confirmForm.style.visibility = 'visible';
    confirmForm.style.height = '';
    confirmForm.style.overflow = '';
    confirmForm.style.opacity = '';
    confirmForm.style.position = '';
    confirmForm.style.left = '';
    codeInput.focus();
    startTimer();
  }, 1500);
});
