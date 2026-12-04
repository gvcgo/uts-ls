import * as CoreML from 'CoreML';

/**
 * An interface that defines the behavior of a custom model.
 */
export interface MLCustomModel<MLCustomModel>{
    /**
     * Creates a custom model with the given description and parameters.
     * @paramLabel modelDescription
     * @paramLabel parameters
     */
    constructor<MLCustomModel>(modelDescription: CoreML.MLModelDescription, parameters: );
    /**
     * Predicts output values from the given input features.
     * @paramLabel from
     * @paramLabel options
     */
    prediction<MLCustomModel>(from: CoreML.MLFeatureProvider, options: CoreML.MLPredictionOptions): CoreML.MLFeatureProvider;
    /**
     * Predicts output values from the given batch of input features.
     * @paramLabel from
     * @paramLabel options
     */
    predictions<MLCustomModel>(from: CoreML.MLBatchProvider, options: CoreML.MLPredictionOptions): CoreML.MLBatchProvider;
}