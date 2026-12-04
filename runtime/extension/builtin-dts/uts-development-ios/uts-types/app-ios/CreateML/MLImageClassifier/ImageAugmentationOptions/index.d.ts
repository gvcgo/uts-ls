import * as CreateML from 'CreateML';
import * as Swift from 'Swift';

export namespace MLImageClassifier{
    /**
     * The variations that the training process can use to generate more
 
training data from the training data you provide.
     */
    export class ImageAugmentationOptions{
        /**
         * The corresponding value of the raw type.
         */
        rawValue: Swift.Int
        /**
         * An option for augmenting training data by blurring each image.
         */
        static blur: CreateML.MLImageClassifier.ImageAugmentationOptions
        /**
         * An option for augmenting training data by flipping each image along
 
the horizontal and vertical axes.
         */
        static flip: CreateML.MLImageClassifier.ImageAugmentationOptions
        /**
         * An option for augmenting training data by lightening or darkening
 
each image.
         */
        static exposure: CreateML.MLImageClassifier.ImageAugmentationOptions
        /**
         * An option for augmenting training data by adding random amounts of
 
noise to each image.
         */
        static noise: CreateML.MLImageClassifier.ImageAugmentationOptions
        /**
         * An option for augmenting training data by rotating each image.
         */
        static rotation: CreateML.MLImageClassifier.ImageAugmentationOptions
        /**
         * An option for augmenting training data by creating cropped versions
 
of each image.
         */
        static crop: CreateML.MLImageClassifier.ImageAugmentationOptions
        /**
         * Creates a set containing the elements of the given array literal.
         * @paramLabel rawValue
         */
        constructor(rawValue: Swift.Int);
    }
}