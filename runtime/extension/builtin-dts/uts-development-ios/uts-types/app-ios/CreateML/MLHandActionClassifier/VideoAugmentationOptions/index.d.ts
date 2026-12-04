import * as CreateML from 'CreateML';
import * as Swift from 'Swift';

export namespace MLHandActionClassifier{
    /**
     * Options a hand action classification training session can use to
 
generate additional training data from the videos you provide.
     */
    export class VideoAugmentationOptions{
        /**
         * The corresponding value of the raw type.
         */
        rawValue: Swift.Int
        /**
         * Apply left-right flips to the pose in a video.
         */
        static horizontallyFlip: CreateML.MLHandActionClassifier.VideoAugmentationOptions
        /**
         * Randomly rotate the pose in a video.
         */
        static rotate: CreateML.MLHandActionClassifier.VideoAugmentationOptions
        /**
         * Randomly translate the pose in a video.
         */
        static translate: CreateML.MLHandActionClassifier.VideoAugmentationOptions
        /**
         * Randomly scale the pose in a video.
         */
        static scale: CreateML.MLHandActionClassifier.VideoAugmentationOptions
        /**
         * Random time interpolation through a video.
         */
        static interpolateFrames: CreateML.MLHandActionClassifier.VideoAugmentationOptions
        /**
         * Randomly drop frames from a video.
         */
        static dropFrames: CreateML.MLHandActionClassifier.VideoAugmentationOptions
        /**
         * Creates a new instance by decoding from the given decoder, when the
 
type’s 
 is 
.
         * @paramLabel rawValue
         */
        constructor(rawValue: Swift.Int);
    }
}