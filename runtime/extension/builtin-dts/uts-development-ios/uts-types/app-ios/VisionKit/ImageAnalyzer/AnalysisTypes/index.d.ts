import * as VisionKit from 'VisionKit';
import * as Swift from 'Swift';

export namespace ImageAnalyzer{
    /**
     * The types of items that an image analyzer looks for in an image.
     */
    export class AnalysisTypes{
        /**
         * The corresponding value of the raw type.
         */
        rawValue: Swift.UInt
        /**
         * Creates an instance from a raw type.
         * @paramLabel rawValue
         */
        constructor(rawValue: Swift.UInt);
        /**
         * Text that appears in an image.
         */
        static text: VisionKit.ImageAnalyzer.AnalysisTypes
        /**
         * Machine-readable codes, such as QR codes, that appear in an image.
         */
        static machineReadableCode: VisionKit.ImageAnalyzer.AnalysisTypes
    }
}