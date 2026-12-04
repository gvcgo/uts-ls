import * as ObjectiveC from 'ObjectiveC';
import * as Vision from 'Vision';
import * as CoreFoundation from 'CoreFoundation';

/**
 * The abstract superclass for image analysis requests that focus on a specific part of an image.
 */
export class VNImageBasedRequest extends Vision.VNRequest{
    /**
     * The region of the image in which Vision will perform the request. 
     */
    regionOfInterest: CoreFoundation.CGRect
    constructor();
    /**
     * @paramLabel completionHandler
     */
    constructor(completionHandler: (param0: [Vision.VNRequest, Error])=> void);
}