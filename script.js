function handleSignup(event){
	event.preventDefault();
	const form = event.target;
	const emailInput = form.email;
	const status = document.getElementById('signup-status');

	const email = String(emailInput.value || '').trim();
	if(!email){
		status.textContent = 'Please enter a valid email.';
		return false;
	}

	status.textContent = 'Opening your email client...';
	const subject = 'Zyra waitlist signup';
	const body = `Please add me to the Zyra waitlist.\n\nEmail: ${email}`;
	window.location.href = `mailto:signup@zyra.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

	setTimeout(()=>{ form.reset(); status.textContent = 'If your email client didn’t open, email signup@zyra.com'; }, 600);
	return false;
}

document.getElementById('year').textContent = new Date().getFullYear();