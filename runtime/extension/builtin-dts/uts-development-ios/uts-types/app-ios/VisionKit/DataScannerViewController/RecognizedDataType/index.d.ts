import * as Vision from 'Vision';
import * as Swift from 'Swift';
import * as VisionKit from 'VisionKit';

export namespace DataScannerViewController{
    /**
     * A type of data that the scanner recognizes.
     */
    export class RecognizedDataType{
        /**
         * Creates a data type for text and information the scanner finds in text.
         * @paramLabel languages
         * @paramLabel textContentType
         */
        static text(languages: Swift.String[], textContentType: VisionKit.DataScannerViewController.TextContentType): VisionKit.DataScannerViewController.RecognizedDataType;
        /**
         * Creates a data type for barcodes the use the specified symbologies.
         * @paramLabel symbologies
         */
        static barcode(symbologies: Vision.VNBarcodeSymbology[]): VisionKit.DataScannerViewController.RecognizedDataType;
        /**
         * Hashes the components of this value using the specified hasher.
         * @paramLabel into
         */
        hash(into: Swift.Hasher): void;
        /**
         * The hash value.
         */
        hashValue: Swift.Int
    }
}