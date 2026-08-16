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
    if (isValidHex(bgHex.value)) {
        const normalized = normalizeHex(bgHex.value);
        bgPicker.value = normalized.toLowerCase();
    }
});

fgHex.addEventListener('input', () => {
    if (isValidHex(fgHex.value)) {
        const normalized = normalizeHex(fgHex.value);
        fgPicker.value = normalized.toLowerCase();
    }
});

const HEX_PATTERN = /^#?([0-9a-fA-F]{6}|[0-9a-fA-F]{3})$/;

function normalizeHex(value) {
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

function hexToRgb(hex) {
    const h = normalizeHex(hex).slice(1);
    return {
        r: parseInt(h.substring(0, 2), 16),
        g: parseInt(h.substring(2, 4), 16),
        b: parseInt(h.substring(4, 6), 16)
    };
}

function srgbToLinear(channel) {
    const c = channel / 255;
    return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
}

function relativeLuminance(hex) {
    const rgb = hexToRgb(hex);
    return 0.2126 * srgbToLinear(rgb.r) + 0.7152 * srgbToLinear(rgb.g) + 0.0722 * srgbToLinear(rgb.b);
}

function contrastRatio(hexA, hexB) {
    const lA = relativeLuminance(hexA);
    const lB = relativeLuminance(hexB);
    const lighter = Math.max(lA, lB);
    const darker = Math.min(lA, lB);
    return (lighter + 0.05) / (darker + 0.05);
}