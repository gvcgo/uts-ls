import * as Swift from 'Swift';
import * as VisionKit from 'VisionKit';

export namespace ImageAnalyzer{
    /**
     * A configuration that specifies the types of items and locales that the image analyzer recognizes.
     */
    export class Configuration{
        /**
         * The types of items that the image analyzer looks for in the image.
         */
        analysisTypes: VisionKit.ImageAnalyzer.AnalysisTypes
        /**
         * The languages to use in text items that the image analyzer recognizes.
         */
        locales: Swift.String[]
        /**
         * Creates a configuration that an image analyzer uses to find items.
         * @paramLabel _
         */
        constructor(param1: VisionKit.ImageAnalyzer.AnalysisTypes);
    }
}