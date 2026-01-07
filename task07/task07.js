export function addParagraph(el) {
    el.innerHTML =
        "<input/><button hidden>Add</button><p>1</p><p>2</p><p>3</p>";

    const input = el.querySelector('input');
    const button = el.querySelector('button');

    input.addEventListener("input", () => {
        button.hidden = !input.value;
    });

    button.addEventListener("click", () => {
        const paragraph = document.createElement("p");
        paragraph.innerHTML = input.value;
        el.appendChild(paragraph);
        input.value = '';

        const paragraphs = el.querySelectorAll("p");
        if (paragraphs.length > 5) {
            console.log(paragraphs[3]);
            paragraphs[0].remove();
        }
    });
}