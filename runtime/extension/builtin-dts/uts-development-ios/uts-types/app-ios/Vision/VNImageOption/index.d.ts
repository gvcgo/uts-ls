import * as Swift from 'Swift';
import * as Vision from 'Vision';

/**
 * An option key passed into 
 creations or requests that take an auxiliary image.
 */
export class VNImageOption{
    /**
     * Initializes an option key using its string name.
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.String);
    rawValue: Swift.String
    /**
     * The dictionary from 
 containing metadata for algorithms like horizon detection.
     */
    static properties: Vision.VNImageOption
    /**
     * An option to specify the camera intrinstics as an 
 or 
 object representing a 
.
     */
    static cameraIntrinsics: Vision.VNImageOption
    /**
     * An option key to specify the 
 to be used in the handler's Core Image operations.
     */
    static ciContext: Vision.VNImageOption
}