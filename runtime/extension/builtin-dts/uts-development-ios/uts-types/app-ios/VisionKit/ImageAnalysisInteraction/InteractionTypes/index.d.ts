import * as VisionKit from 'VisionKit';
import * as Swift from 'Swift';

export namespace ImageAnalysisInteraction{
    /**
     * The types of interactions that the user can perform with an image.
     */
    export class InteractionTypes{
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
         * A type of interaction that’s suitable for all types of items in an image.
         */
        static automatic: VisionKit.ImageAnalysisInteraction.InteractionTypes
        /**
         * A type of interaction with text that the analyzer finds in an image, such as copy and translate, without data detectors.
         */
        static textSelection: VisionKit.ImageAnalysisInteraction.InteractionTypes
        /**
         * A type of interaction with data that the analyzer detects in text, such as URLs, email addresses, and physical addresses.
         */
        static dataDetectors: VisionKit.ImageAnalysisInteraction.InteractionTypes
    }
}