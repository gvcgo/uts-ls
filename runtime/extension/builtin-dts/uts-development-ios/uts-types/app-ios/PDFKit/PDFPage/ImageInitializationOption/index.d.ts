import * as Swift from 'Swift';
import * as PDFKit from 'PDFKit';

export namespace PDFPage{
    export class ImageInitializationOption{
        /**
         * @paramLabel rawValue
         */
        constructor(rawValue: Swift.String);
        rawValue: Swift.String
        static mediaBox: PDFKit.PDFPage.ImageInitializationOption
        static rotation: PDFKit.PDFPage.ImageInitializationOption
        static upscaleIfSmaller: PDFKit.PDFPage.ImageInitializationOption
        static compressionQuality: PDFKit.PDFPage.ImageInitializationOption
    }
}