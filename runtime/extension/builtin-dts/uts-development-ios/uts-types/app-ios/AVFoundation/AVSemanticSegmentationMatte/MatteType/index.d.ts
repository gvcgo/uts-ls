import * as Swift from 'Swift';
import * as AVFoundation from 'AVFoundation';

export namespace AVSemanticSegmentationMatte{
    /**
     * A structure that defines the types of segmentation matte images that you can capture along with the primary image.
     */
    export class MatteType{
        /**
         * Creates a matte type with a string.
         * @paramLabel rawValue
         */
        constructor(rawValue: Swift.String);
        rawValue: Swift.String
        /**
         * A matting image that segments the skin from all people in the visible field of view of an image.
         */
        static skin: AVFoundation.AVSemanticSegmentationMatte.MatteType
        /**
         * A matting image that segments the hair from all people in the visible field of view of an image.
         */
        static hair: AVFoundation.AVSemanticSegmentationMatte.MatteType
        /**
         * A matting image that segments the teeth from all people in the visible field of view of an image.
         */
        static teeth: AVFoundation.AVSemanticSegmentationMatte.MatteType
        /**
         * A matting image that segments eyeglasses and sunglasses from all people in the visible field of view of an image.
         */
        static glasses: AVFoundation.AVSemanticSegmentationMatte.MatteType
    }
}