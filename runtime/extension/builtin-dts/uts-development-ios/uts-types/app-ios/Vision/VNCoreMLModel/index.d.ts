import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as CoreML from 'CoreML';
import * as Vision from 'Vision';

/**
 * A container for a Core ML model used with Vision requests.
 */
export class VNCoreMLModel extends ObjectiveC.NSObject{
    /**
     * Creates a model container to be used with 
.
     * @paramLabel for
     */
    constructor(_for: CoreML.MLModel);
    /**
     * The name of the 
 that Vision sets from the request handler. 
     */
    inputImageFeatureName: Swift.String
    /**
     * An optional object to support inputs outside Vision.
     */
    featureProvider: CoreML.MLFeatureProvider
}