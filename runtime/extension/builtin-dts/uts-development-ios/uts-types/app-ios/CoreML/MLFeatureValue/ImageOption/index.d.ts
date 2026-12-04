import * as Swift from 'Swift';
import * as CoreML from 'CoreML';

export namespace MLFeatureValue{
    /**
     * The initializer options you use to crop and scale an image when creating an image feature value.
     */
    export class ImageOption{
        /**
         * Creates an image feature option key from a raw value string.
         * @paramLabel _
         */
        constructor(param1: Swift.String);
        /**
         * Creates an image feature option key from a raw value string.
         * @paramLabel rawValue
         */
        constructor(rawValue: Swift.String);
        rawValue: Swift.String
        /**
         * The option you use to crop an image when creating an image feature value.
         */
        static cropRect: CoreML.MLFeatureValue.ImageOption
        /**
         * The option you use to crop and scale an image when creating an image feature value.
         */
        static cropAndScale: CoreML.MLFeatureValue.ImageOption
    }
}