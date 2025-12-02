const input = document.getElementById('inputText');
const button = document.getElementById('addButton');

input.addEventListener('input', () => manageButton(input, button));
button.addEventListener('click', () => addParagraph(input));

function manageButton(input, button) {

    if (input.value.trim() === '') {
        button.hidden = true;
    } else {
        button.hidden = false;
    }
}

function addParagraph(input) {

    const paragraph = document.createElement('p');
    paragraph.textContent = input.value;

    const article = document.getElementById('article');
    article.appendChild(paragraph);
    input.value = '';

    const paragraphs = document.querySelectorAll('p');
    if (paragraphs.length > 5) {
        paragraphs[0].remove();
    }
}