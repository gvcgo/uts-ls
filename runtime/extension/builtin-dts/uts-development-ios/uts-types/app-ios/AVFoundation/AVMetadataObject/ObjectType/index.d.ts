import * as Swift from 'Swift';
import * as AVFoundation from 'AVFoundation';

export namespace AVMetadataObject{
    /**
     * Constants that identify metadata object types.
     */
    export class ObjectType{
        /**
         * Creates a metadata object type with a string value.
         * @paramLabel rawValue
         */
        constructor(rawValue: Swift.String);
        rawValue: Swift.String
        /**
         * A constant that identifies human body metadata.
         */
        static humanBody: AVFoundation.AVMetadataObject.ObjectType
        /**
         * A constant that identifies cat body metadata.
         */
        static catBody: AVFoundation.AVMetadataObject.ObjectType
        /**
         * A constant that identifies dog body metadata.
         */
        static dogBody: AVFoundation.AVMetadataObject.ObjectType
        /**
         * A constant that identifies saliency metadata.
         */
        static salientObject: AVFoundation.AVMetadataObject.ObjectType
        /**
         * A constant that identifies face metadata.
         */
        static face: AVFoundation.AVMetadataObject.ObjectType
        /**
         * A constant that identifies the UPC-E symbology.
         */
        static upce: AVFoundation.AVMetadataObject.ObjectType
        /**
         * A constant that identifies the Code 39 symbology.
         */
        static code39: AVFoundation.AVMetadataObject.ObjectType
        /**
         * A constant that identifies the Code 39 mod 43 symbology.
         */
        static code39Mod43: AVFoundation.AVMetadataObject.ObjectType
        /**
         * A constant that identifies the EAN-13 symbology.
         */
        static ean13: AVFoundation.AVMetadataObject.ObjectType
        /**
         * A constant that identifies the EAN-8 symbology.
         */
        static ean8: AVFoundation.AVMetadataObject.ObjectType
        /**
         * A constant that identifies the Code 93 symbology.
         */
        static code93: AVFoundation.AVMetadataObject.ObjectType
        /**
         * A constant that identifies the Code 128 symbology.
         */
        static code128: AVFoundation.AVMetadataObject.ObjectType
        /**
         * A constant that identifies the PDF417 symbology.
         */
        static pdf417: AVFoundation.AVMetadataObject.ObjectType
        /**
         * A constant that identifies the QR symbology.
         */
        static qr: AVFoundation.AVMetadataObject.ObjectType
        /**
         * A constant that identifies the Aztec symbology.
         */
        static aztec: AVFoundation.AVMetadataObject.ObjectType
        /**
         * A constant that identifies the Interleaved 2 of 5 symbology.
         */
        static interleaved2of5: AVFoundation.AVMetadataObject.ObjectType
        /**
         * A constant that identifies the ITF14 symbology.
         */
        static itf14: AVFoundation.AVMetadataObject.ObjectType
        /**
         * A constant that identifies the DataMatrix symbology.
         */
        static dataMatrix: AVFoundation.AVMetadataObject.ObjectType
        /**
         * A constant that identifies the Codabar symbology.
         */
        static codabar: AVFoundation.AVMetadataObject.ObjectType
        /**
         * A constant that identifies the GS1 DataBar symbology.
         */
        static gs1DataBar: AVFoundation.AVMetadataObject.ObjectType
        /**
         * A constant that identifies the GS1 DataBar Expanded symbology.
         */
        static gs1DataBarExpanded: AVFoundation.AVMetadataObject.ObjectType
        /**
         * A constant that identifies the GS1 DataBar Limited symbology.
         */
        static gs1DataBarLimited: AVFoundation.AVMetadataObject.ObjectType
        /**
         * A constant that identifies the Micro QR symbology.
         */
        static microQR: AVFoundation.AVMetadataObject.ObjectType
        /**
         * A constant that identifies the Micro PDF417 symbology.
         */
        static microPDF417: AVFoundation.AVMetadataObject.ObjectType
    }
}