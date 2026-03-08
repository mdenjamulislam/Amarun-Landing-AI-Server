const QRCode = require('qrcode');

/**
 * Generates a base64 encoded QR Code image from a text/url.
 * @param {string} text - The text or URL to encode.
 * @returns {Promise<string>} - The base64 Data URL of the QR code.
 */
const generateQRCode = async (text) => {
    try {
        const url = await QRCode.toDataURL(text);
        return url;
    } catch (err) {
        console.error('Failed to generate QR Code:', err);
        throw new Error('Failed to generate QR code');
    }
};

module.exports = {
    generateQRCode,
};
