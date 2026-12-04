import * as CreateML from 'CreateML';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

export namespace MLImageClassifier{
    /**
     * A custom feature extractor a training session uses to train an image
 
classifier.
     */
    export class CustomFeatureExtractor{
        /**
         * The location of a neural network 
 file that takes an image
 
as an input.
         */
        modelPath: Foundation.URL
        /**
         * The name of the output from a feature extraction layer within the
 
model.
         */
        outputName: Swift.String
        /**
         * Creates a custom feature extractor given a model file and an
 
optional output layer name.
         * @paramLabel modelPath
         * @paramLabel outputName
         */
        constructor(modelPath: Foundation.URL, outputName: Swift.String);
    }
}