export * from "./ValidationData"
export * from "./ModelAlgorithmType"

import * as Swift from 'Swift';
import * as CreateML from 'CreateML';

export namespace MLHandActionClassifier{
    /**
     * A set of parameters that affect the training process of a hand action
 
classifier task.
     */
    export class ModelParameters{
        validation: CreateML.MLHandActionClassifier.ModelParameters.ValidationData
        batchSize: Swift.Int
        maximumIterations: Swift.Int
        predictionWindowSize: Swift.Int
        augmentationOptions: CreateML.MLHandActionClassifier.VideoAugmentationOptions
        algorithm: CreateML.MLHandActionClassifier.ModelParameters.ModelAlgorithmType
        targetFrameRate: Swift.Double
        /**
         * @paramLabel validation
         * @paramLabel batchSize
         * @paramLabel maximumIterations
         * @paramLabel predictionWindowSize
         * @paramLabel augmentationOptions
         * @paramLabel algorithm
         * @paramLabel targetFrameRate
         */
        constructor(validation: CreateML.MLHandActionClassifier.ModelParameters.ValidationData, batchSize: Swift.Int, maximumIterations: Swift.Int, predictionWindowSize: Swift.Int, augmentationOptions: CreateML.MLHandActionClassifier.VideoAugmentationOptions, algorithm: CreateML.MLHandActionClassifier.ModelParameters.ModelAlgorithmType, targetFrameRate: Swift.Double);
        description: Swift.String
        debugDescription: Swift.String
        playgroundDescription: any
    }
}