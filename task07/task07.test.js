import { addParagraph } from "./task07";

describe("addParagraph", () => {
    it("is a function", () => {
        expect(addParagraph).toBeInstanceOf(Function);
    });
});

describe("addParagraph", () => {
    let el;
    let input;
    let button;
    beforeEach(() => {
        el = document.createElement("div");
        addParagraph(el);
        input = el.querySelector("input");
        button = el.querySelector("button");
    });

    afterEach(() => {
        document.body.innerHTML = "";
    });

    const enterText = (text) => {
        input.value = text;
        input.dispatchEvent(new Event("input"));
    };
    const clickButton = () => button.click();
    const isButtonVisible = () => !button.hidden;

    const getParagraphs = () =>
        Array.from(el.querySelectorAll("p")).map((el) => el.innerHTML);

    it("shows initial markup", () => {
        expect(input).not.toBe(null);
        expect(button).not.toBe(null);
        expect(isButtonVisible()).toBe(false);
        expect(getParagraphs()).toEqual(["1", "2", "3"]);
    });

    it("button appears on entering text", () => {
        const text = `${Math.random()}`;
        enterText(text);
        expect(isButtonVisible()).toBe(true);
    });

    it("adds paragraph with text from input", () => {
        const text = `${Math.random()}`;
        enterText(text);
        clickButton();
        expect(getParagraphs()).toEqual(["1", "2", "3", text]);
    });

    it("removes extra paragraph", () => {
        const text1 = `${Math.random()}`;
        enterText(text1);
        clickButton();
        const text2 = `${Math.random()}`;
        enterText(text2);
        clickButton();
        const text3 = `${Math.random()}`;
        enterText(text3);
        clickButton();
        expect(getParagraphs()).toEqual(["2", "3", text1, text2, text3]);
    });

});
