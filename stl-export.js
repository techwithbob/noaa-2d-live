// Make functions available globally for Kotlin/Wasm
globalThis.createBuffer = function(size) {
    return new Uint8Array(size);
};

globalThis.setBufferByte = function(buffer, offset, value) {
    buffer[offset] = value;
};

globalThis.downloadBuffer = function(buffer, filename) {
    const blob = new Blob([buffer], { type: 'application/octet-stream' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
};