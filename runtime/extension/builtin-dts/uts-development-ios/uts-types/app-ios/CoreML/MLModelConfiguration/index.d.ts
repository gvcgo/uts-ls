import * as ObjectiveC from 'ObjectiveC';
import * as Metal from 'Metal';
import * as CoreML from 'CoreML';
import * as Swift from 'Swift';

/**
 * The settings for creating or updating a machine learning model.
 */
export class MLModelConfiguration extends ObjectiveC.NSObject{
    /**
     * A human readable name of a model for display purposes.
     */
    modelDisplayName: Swift.String
    /**
     * The processing unit or units the model uses to make predictions.
     */
    computeUnits: CoreML.MLComputeUnits
    constructor();
    /**
     * A Boolean value that determines whether to allow low-precision accumulation on a GPU.
     */
    allowLowPrecisionAccumulationOnGPU: Swift.Bool
    /**
     * The metal device you prefer this model use to make predictions (inference) and update the model.
     */
    preferredMetalDevice: Metal.MTLDevice
    /**
     * A dictionary of configuration settings your app can override when loading a model.
     */
    parameters: 
}