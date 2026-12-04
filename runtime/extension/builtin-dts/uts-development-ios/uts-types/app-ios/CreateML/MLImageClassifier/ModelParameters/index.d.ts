export * from "./ClassifierType"
export * from "./ValidationData"
export * from "./ModelAlgorithmType"

import * as CreateML from 'CreateML';
import * as Swift from 'Swift';

export namespace MLImageClassifier{
    /**
     * Parameters that affect the process of training an image classifier
 
model.
     */
    export class ModelParameters{
        maxIterations: Swift.Int
        augmentationOptions: CreateML.MLImageClassifier.ImageAugmentationOptions
        algorithm: CreateML.MLImageClassifier.ModelParameters.ModelAlgorithmType
        validationData: 
        validation: CreateML.MLImageClassifier.ModelParameters.ValidationData
        featureExtractor: CreateML.MLImageClassifier.FeatureExtractorType
        /**
         * @paramLabel validation
         * @paramLabel maxIterations
         * @paramLabel augmentation
         * @paramLabel algorithm
         */
        constructor(validation: CreateML.MLImageClassifier.ModelParameters.ValidationData, maxIterations: Swift.Int, augmentation: CreateML.MLImageClassifier.ImageAugmentationOptions, algorithm: CreateML.MLImageClassifier.ModelParameters.ModelAlgorithmType);
        /**
         * @paramLabel featureExtractor
         * @paramLabel validation
         * @paramLabel maxIterations
         * @paramLabel augmentationOptions
         */
        constructor(featureExtractor: CreateML.MLImageClassifier.FeatureExtractorType, validation: CreateML.MLImageClassifier.ModelParameters.ValidationData, maxIterations: Swift.Int, augmentationOptions: CreateML.MLImageClassifier.ImageAugmentationOptions);
        /**
         * @paramLabel featureExtractor
         * @paramLabel validationData
         * @paramLabel maxIterations
         * @paramLabel augmentationOptions
         */
        constructor(featureExtractor: CreateML.MLImageClassifier.FeatureExtractorType, validationData: , maxIterations: Swift.Int, augmentationOptions: CreateML.MLImageClassifier.ImageAugmentationOptions);
        /**
         * @paramLabel featureExtractor
         * @paramLabel validationData
         * @paramLabel maxIterations
         * @paramLabel augmentationOptions
         */
        constructor(featureExtractor: CreateML.MLImageClassifier.FeatureExtractorType, validationData: CreateML.MLImageClassifier.DataSource, maxIterations: Swift.Int, augmentationOptions: CreateML.MLImageClassifier.ImageAugmentationOptions);
        description: Swift.String
        debugDescription: Swift.String
        playgroundDescription: any
    }
}