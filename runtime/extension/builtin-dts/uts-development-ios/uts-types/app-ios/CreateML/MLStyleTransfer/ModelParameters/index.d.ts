export * from "./ModelAlgorithmType"
export * from "./ValidationData"

import * as Swift from 'Swift';
import * as CreateML from 'CreateML';

export namespace MLStyleTransfer{
    /**
     * Parameters that affect the training process of a style transfer model.
     */
    export class ModelParameters{
        /**
         * The style transfer task’s training algorithm that prioritizes either
 
speed or quality.
         */
        algorithm: CreateML.MLStyleTransfer.ModelParameters.ModelAlgorithmType
        /**
         * The style transfer model’s validation dataset.
         */
        validation: CreateML.MLStyleTransfer.ModelParameters.ValidationData
        /**
         * The largest number of iterations the style transfer model can use
 
during training.
         */
        maxIterations: Swift.Int
        /**
         * The amount of detail the task applies from the input style image to
 
the stylized image output.
         */
        textelDensity: Swift.Int
        /**
         * The amount of influence the input style image has in the stylized
 
image output.
         */
        styleStrength: Swift.Int
        /**
         * Creates a new set of training parameters for a style transfer model.
         * @paramLabel algorithm
         * @paramLabel validation
         * @paramLabel maxIterations
         * @paramLabel textelDensity
         * @paramLabel styleStrength
         */
        constructor(algorithm: CreateML.MLStyleTransfer.ModelParameters.ModelAlgorithmType, validation: CreateML.MLStyleTransfer.ModelParameters.ValidationData, maxIterations: Swift.Int, textelDensity: Swift.Int, styleStrength: Swift.Int);
        /**
         * A text representation of the style transfer model parameters.
         */
        description: Swift.String
        /**
         * A text representation of the style transfer model parameters that’s
 
suitable for output during debugging.
         */
        debugDescription: Swift.String
        /**
         * A description of the style transfer model parameters shown in a
 
playground.
         */
        playgroundDescription: any
    }
}