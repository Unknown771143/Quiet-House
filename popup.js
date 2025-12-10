
let selectedRating = 0;

const popup = document.getElementById('rating-popup');
const closeBtn = document.querySelector('.close-popup');
const stars = document.querySelectorAll('.star');
const ratingText = document.querySelector('.rating-text');
const submitButton = document.getElementById('submit-rating');

stars.forEach(star => {
	star.addEventListener('click', function() {
		selectedRating = this.getAttribute('data-value');
		updateStars(selectedRating);
		updateText(selectedRating);
	});
});

function updateStars(rating) {
	stars.forEach(star => {
		if (star.getAttribute('data-value') <= rating) {
			star.classList.add('active');
		} else {
			star.classList.remove('active');
		}
	});
}

function updateText(rating) {
	const messages = {
		'1': 'We will try better!',
		'2': 'Thanks you for the feedback!',
		'3': 'Thanks you for the feedback!',
		'4': 'Great! Thank you',
		'5': 'Awesome! We appreciate it'
	};
	ratingText.textContent = messages[rating];
}

submitButton.addEventListener('click', function() {
	if (selectedRating > 0) {
		ratingText.textContent = 'Thank you for rating us ' + selectedRating + ' stars!';
		setTimeout(function() {
			popup.classList.add('hidden');
		}, 1500);
	} else {
		alert('Please select a rating first');
	}
});

closeBtn.addEventListener('click', function() {
	popup.classList.add('hidden');
});

popup.addEventListener('click', function(e) {
	if (e.target === popup) {
		popup.classList.add('hidden');
	}
});
