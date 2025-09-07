let darkToggleBtn = document.querySelector('.darkMood');
let darkIcon = darkToggleBtn.querySelector('i');




darkToggleBtn.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');

    if (document.body.classList.contains('dark-mode')) {
    darkIcon.classList.remove('fa-star-and-crescent');
    darkIcon.classList.add('fa-lightbulb');
    } else {
    darkIcon.classList.remove('fa-lightbulb');
    darkIcon.classList.add('fa-star-and-crescent');
    }
});