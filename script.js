const bgPicker = document.getElementById('bg-picker');
const bgHex = document.getElementById('bg-hex');
const fgPicker = document.getElementById('fg-picker');
const fgHex = document.getElementById('fg-hex');

bgPicker.addEventListener('input',() => {
    bgHex.value = bgPicker.value.toUpperCase();
});

fgPicker.addEventListener('input', () => {
    fgHex.value = fgPicker.value.toUpperCase();
});

bgHex.addEventListener('input', () => {
    bgPicker.value = bgHex.value;
});

fgHex.addEventListener('input', () => {
    fgPicker.value = fgHex.value;
});

const HEX_PATTERN = /^#?([0-9a-fA-F]{6}|[0-9a-fA-F]{3})$/;

function normaLizeHex(value) {
    let v = value.trim();
    if (v.charAt(0) !== '#') v = '#' + v;
    if (v.length == 4) {

        v = '#' + v[1] + v[1] + v[2] + v[2] + v[3] + v[3];
    }
    return v .toUpperCase();
}

function isValidHex(value) {
    return HEX_PATTERN.test(value.trim());
}