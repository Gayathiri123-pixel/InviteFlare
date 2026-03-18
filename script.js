document.getElementById('rsvp-form').addEventListener('submit', function(event) {
    event.preventDefault();

    const name     = document.getElementById('name').value.trim();
    const guests   = document.getElementById('guests').value;
    const email    = document.getElementById('email').value.trim();
    const comments = document.getElementById('comments').value.trim();

    console.log('RSVP Submission:');
    console.log(`Name: ${name}`);
    console.log(`Guests: ${guests}`);
    console.log(`Email: ${email}`);
    console.log(`Comments: ${comments}`);

    // Show success message
    const successMsg = document.getElementById('success-msg');
    successMsg.textContent = `🎊 Yay ${name}! Can't wait to see you at the party!`;
    successMsg.style.display = 'block';
    setTimeout(() => successMsg.style.display = 'none', 4000);

    // Add to guest list
    const guestSection = document.getElementById('guest-section');
    const guestList    = document.getElementById('guest-list');
    guestSection.style.display = 'block';

    const li = document.createElement('li');
    li.innerHTML = `🌸 <strong>${name}</strong> (${guests} guest${guests > 1 ? 's' : ''})${comments ? ` — <em style="color:#9d6b8a">"${comments}"</em>` : ''}`;
    guestList.appendChild(li);

    // Reset form
    this.reset();
});
