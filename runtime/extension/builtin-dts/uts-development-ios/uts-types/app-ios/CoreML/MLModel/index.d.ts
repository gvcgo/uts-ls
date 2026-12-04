import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as CoreML from 'CoreML';

/**
 * An encapsulation of all the details of your machine learning model.
 */
export class MLModel extends ObjectiveC.NSObject{
    /**
     * Model information you use at runtime during development, which Xcode also displays in its Core ML model editor view.
     */
    modelDescription: CoreML.MLModelDescription
    /**
     * The configuration of the model set during initialization.
     */
    configuration: CoreML.MLModelConfiguration
    /**
     * Creates a Core ML model instance from a compiled model file and a custom configuration.
     * @paramLabel contentsOf
     */
    constructor(contentsOf: Foundation.URL);
    /**
     * Creates a Core ML model instance from a compiled model file and a custom configuration.
     * @paramLabel contentsOf
     * @paramLabel configuration
     */
    constructor(contentsOf: Foundation.URL, configuration: CoreML.MLModelConfiguration);
    /**
     * Generates a prediction from the feature values within the input feature provider using the prediction options.
     * @paramLabel from
     */
    prediction(from: CoreML.MLFeatureProvider): CoreML.MLFeatureProvider;
    /**
     * Generates a prediction from the feature values within the input feature provider using the prediction options.
     * @paramLabel from
     * @paramLabel options
     */
    prediction(from: CoreML.MLFeatureProvider, options: CoreML.MLPredictionOptions): CoreML.MLFeatureProvider;
    /**
     * Generates a prediction for each input feature provider within the batch provider using the prediction options.
     * @paramLabel fromBatch
     */
    predictions(fromBatch: CoreML.MLBatchProvider): CoreML.MLBatchProvider;
    /**
     * Generates a prediction for each input feature provider within the batch provider using the prediction options.
     * @paramLabel from
     * @paramLabel options
     */
    predictions(from: CoreML.MLBatchProvider, options: CoreML.MLPredictionOptions): CoreML.MLBatchProvider;
    /**
     * Returns a model parameter value for a key.
     * @paramLabel for
     */
    parameterValue(_for: CoreML.MLParameterKey): any;
    /**
     * Creates a Core ML model instance asynchronously from a compiled model file, a custom configuration, and a completion handler.
     * @paramLabel _
     * @paramLabel configuration
     * @paramLabel completionHandler
     */
    static load(param1: CoreML.MLModelAsset, configuration: CoreML.MLModelConfiguration, completionHandler: (param0: [CoreML.MLModel, Error])=> void): void;
    /**
     * Creates a Core ML model instance asynchronously from a compiled model file, a custom configuration, and a completion handler.
     * @paramLabel asset
     * @paramLabel configuration
     */
    static load(asset: CoreML.MLModelAsset, configuration: CoreML.MLModelConfiguration): CoreML.MLModel;
    /**
     * Creates a Core ML model instance from a compiled model file and a custom configuration.
     */
    constructor();
    /**
     * Compiles a model on the device to update the model in your app.
     * @paramLabel at
     */
    static compileModel(at: Foundation.URL): Foundation.URL;
    /**
     * Creates a Core ML model instance asynchronously from a compiled model file, a custom configuration, and a completion handler.
     * @paramLabel contentsOf
     * @paramLabel configuration
     * @paramLabel completionHandler
     */
    static load(contentsOf: Foundation.URL, configuration: CoreML.MLModelConfiguration, completionHandler: (param0: (Swift.Result<CoreML.MLModel, Error>))=> void): void;
    /**
     * Creates a Core ML model instance asynchronously from a compiled model file, a custom configuration, and a completion handler.
     * @paramLabel contentsOf
     * @paramLabel configuration
     */
    static load(contentsOf: Foundation.URL, configuration: CoreML.MLModelConfiguration): CoreML.MLModel;
    /**
     * Compiles a model on the device to update the model in your app.
     * @paramLabel at
     * @paramLabel completionHandler
     */
    static compileModel(at: Foundation.URL, completionHandler: (param0: (Swift.Result<Foundation.URL, Error>))=> void): void;
    /**
     * Compiles a model on the device to update the model in your app.
     * @paramLabel at
     */
    static compileModel(at: Foundation.URL): Foundation.URL;
}