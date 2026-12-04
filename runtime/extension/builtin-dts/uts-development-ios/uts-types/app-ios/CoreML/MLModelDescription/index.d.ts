import * as ObjectiveC from 'ObjectiveC';
import * as CoreML from 'CoreML';
import * as Swift from 'Swift';

/**
 * Information about a model, primarily the input and output format for each feature the model expects, and optional metadata.
 */
export class MLModelDescription extends ObjectiveC.NSObject{
    /**
     * A dictionary of input feature descriptions, which the model keys by the input’s name.
     */
    inputDescriptionsByName: 
    /**
     * A dictionary of output feature descriptions, which the model keys by the output’s name.
     */
    outputDescriptionsByName: 
    /**
     * The name of the primary prediction feature output description.
     */
    predictedFeatureName: Swift.String
    /**
     * The name of the feature output description for all probabilities of a prediction.
     */
    predictedProbabilitiesName: Swift.String
    /**
     * A dictionary of the model’s creation information, such as its description, author, version, and license.
     */
    metadata: 
    /**
     * An array of labels, which can be either strings or a numbers, for classifier models.
     */
    classLabels: any[]
    constructor();
    /**
     * A Boolean value that indicates whether you can update the model with additional training.
     */
    isUpdatable: Swift.Bool
    /**
     * A dictionary of the training input feature descriptions, which the model keys by the input’s name.
     */
    trainingInputDescriptionsByName: 
    /**
     * A dictionary of the descriptions for the model’s parameters.
     */
    parameterDescriptionsByKey: 
}