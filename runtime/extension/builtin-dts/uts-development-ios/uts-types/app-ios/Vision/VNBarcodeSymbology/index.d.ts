import * as Swift from 'Swift';
import * as Vision from 'Vision';

/**
 * The barcode symbologies that the framework detects.
 */
export class VNBarcodeSymbology{
    /**
     * Creates a symbology with a string value.
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.String);
    rawValue: Swift.String
    /**
     * A constant that indicates Aztec symbology.
     */
    static aztec: Vision.VNBarcodeSymbology
    /**
     * A constant that indicates Code 39 symbology.
     */
    static code39: Vision.VNBarcodeSymbology
    /**
     * A constant that indicates Code 39 symbology with a checksum.
     */
    static code39Checksum: Vision.VNBarcodeSymbology
    /**
     * A constant that indicates Code 39 Full ASCII symbology.
     */
    static code39FullASCII: Vision.VNBarcodeSymbology
    /**
     * A constant that indicates Code 39 Full ASCII symbology with a checksum.
     */
    static code39FullASCIIChecksum: Vision.VNBarcodeSymbology
    /**
     * A constant that indicates Code 93 symbology.
     */
    static code93: Vision.VNBarcodeSymbology
    /**
     * A constant that indicates Code 93i symbology.
     */
    static code93i: Vision.VNBarcodeSymbology
    /**
     * A constant that indicates Code 128 symbology.
     */
    static code128: Vision.VNBarcodeSymbology
    /**
     * A constant that indicates Data Matrix symbology.
     */
    static dataMatrix: Vision.VNBarcodeSymbology
    /**
     * A constant that indicates EAN-8 symbology.
     */
    static ean8: Vision.VNBarcodeSymbology
    /**
     * A constant that indicates EAN-13 symbology.
     */
    static ean13: Vision.VNBarcodeSymbology
    /**
     * A constant that indicates Interleaved 2 of 5 (ITF) symbology.
     */
    static i2of5: Vision.VNBarcodeSymbology
    /**
     * A constant that indicates Interleaved 2 of 5 (ITF) symbology with a checksum.
     */
    static i2of5Checksum: Vision.VNBarcodeSymbology
    /**
     * A constant that indicates ITF-14 symbology.
     */
    static itf14: Vision.VNBarcodeSymbology
    /**
     * A constant that indicates PDF417 symbology.
     */
    static pdf417: Vision.VNBarcodeSymbology
    /**
     * A constant that indicates Quick Response (QR) symbology.
     */
    static qr: Vision.VNBarcodeSymbology
    /**
     * A constant that indicates UPC-E symbology.
     */
    static upce: Vision.VNBarcodeSymbology
    /**
     * A constant that indicates Codabar symbology.
     */
    static codabar: Vision.VNBarcodeSymbology
    /**
     * A constant that indicates GS1 DataBar symbology.
     */
    static gs1DataBar: Vision.VNBarcodeSymbology
    /**
     * A constant that indicates GS1 DataBar Expanded symbology.
     */
    static gs1DataBarExpanded: Vision.VNBarcodeSymbology
    /**
     * A constant that indicates GS1 DataBar Limited symbology.
     */
    static gs1DataBarLimited: Vision.VNBarcodeSymbology
    /**
     * A constant that indicates MicroPDF417 symbology.
     */
    static microPDF417: Vision.VNBarcodeSymbology
    /**
     * A constant that indicates MicroQR symbology.
     */
    static microQR: Vision.VNBarcodeSymbology
    /**
     * A constant that indicates Aztec symbology.
     */
    static Aztec: Vision.VNBarcodeSymbology
    /**
     * A constant that indicates Code 39 symbology.
     */
    static Code39: Vision.VNBarcodeSymbology
    /**
     * A constant that indicates Code 39 symbology with a checksum.
     */
    static Code39Checksum: Vision.VNBarcodeSymbology
    /**
     * A constant that indicates Code 39 Full ASCII symbology.
     */
    static Code39FullASCII: Vision.VNBarcodeSymbology
    /**
     * A constant that indicates Code 39 Full ASCII symbology with a checksum.
     */
    static Code39FullASCIIChecksum: Vision.VNBarcodeSymbology
    /**
     * A constant that indicates Code 93 symbology.
     */
    static Code93: Vision.VNBarcodeSymbology
    /**
     * A constant that indicates Code 93i symbology.
     */
    static Code93i: Vision.VNBarcodeSymbology
    /**
     * A constant that indicates Code 128 symbology.
     */
    static Code128: Vision.VNBarcodeSymbology
    /**
     * A constant that indicates Data Matrix symbology.
     */
    static DataMatrix: Vision.VNBarcodeSymbology
    /**
     * A constant that indicates EAN-8 symbology.
     */
    static EAN8: Vision.VNBarcodeSymbology
    /**
     * A constant that indicates EAN-13 symbology.
     */
    static EAN13: Vision.VNBarcodeSymbology
    /**
     * A constant that indicates Interleaved 2 of 5 (ITF) symbology.
     */
    static I2of5: Vision.VNBarcodeSymbology
    /**
     * A constant that indicates Interleaved 2 of 5 (ITF) symbology with a checksum.
     */
    static I2of5Checksum: Vision.VNBarcodeSymbology
    /**
     * A constant that indicates ITF-14 symbology.
     */
    static ITF14: Vision.VNBarcodeSymbology
    /**
     * A constant that indicates PDF417 symbology.
     */
    static PDF417: Vision.VNBarcodeSymbology
    /**
     * A constant that indicates Quick Response (QR) symbology.
     */
    static QR: Vision.VNBarcodeSymbology
    /**
     * A constant that indicates UPC-E symbology.
     */
    static UPCE: Vision.VNBarcodeSymbology
}