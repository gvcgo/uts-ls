import * as Swift from 'Swift';
import * as PDFKit from 'PDFKit';

export class PDFBorderKey{
    /**
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.String);
    rawValue: Swift.String
    static lineWidth: PDFKit.PDFBorderKey
    static style: PDFKit.PDFBorderKey
    static dashPattern: PDFKit.PDFBorderKey
}