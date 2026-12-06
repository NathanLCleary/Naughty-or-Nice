"use strict";

const form = document.querySelector("#name-form");
const result = document.querySelector("#result");

form.addEventListener("submit", event => {
    event.preventDefault();
    const fields = new FormData(form);
    const first = fields.get("first").trim();
    const last = fields.get("last").trim();

    if (!/\p{L}/u.test(first) || !/\p{L}/u.test(last)) {
        delete result.dataset.draw;
        result.textContent = "Enter a first and last name to play.";
        return;
    }

    const nice = Math.random() < 0.5;
    result.dataset.draw = nice ? "nice" : "naughty";
    result.textContent = `${first} ${last}, you drew the ${nice ? "Nice" : "Naughty"} list!`;
});
