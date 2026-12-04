import * as CreateML from 'CreateML';
import * as Swift from 'Swift';

export namespace MLHandPoseClassifier{
    /**
     * Options a hand pose classification training session can use to generate
 
additional training data from the images you provide.
     */
    export class ImageAugmentationOptions{
        /**
         * The corresponding value of the raw type.
         */
        rawValue: Swift.Int
        /**
         * Apply left-right flips to the pose in an image.
         */
        static horizontallyFlip: CreateML.MLHandPoseClassifier.ImageAugmentationOptions
        /**
         * Randomly rotate the pose in an image.
         */
        static rotate: CreateML.MLHandPoseClassifier.ImageAugmentationOptions
        /**
         * Randomly translate the pose in an image.
         */
        static translate: CreateML.MLHandPoseClassifier.ImageAugmentationOptions
        /**
         * Randomly scale the pose in an image.
         */
        static scale: CreateML.MLHandPoseClassifier.ImageAugmentationOptions
        /**
         * Creates a set containing the elements of the given array literal.
         * @paramLabel rawValue
         */
        constructor(rawValue: Swift.Int);
    }
}