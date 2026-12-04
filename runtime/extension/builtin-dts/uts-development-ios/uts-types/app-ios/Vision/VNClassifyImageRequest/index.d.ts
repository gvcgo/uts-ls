import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Vision from 'Vision';

/**
 * A request to classify an image.
 */
export class VNClassifyImageRequest extends Vision.VNImageBasedRequest{
    /**
     * Requests the collection of classifications that the Vision framework recognizes.
     * @paramLabel forRevision
     */
    static knownClassifications(forRevision: Swift.Int): Vision.VNClassificationObservation[];
    /**
     * Returns the classification identifiers that the request supports in its current configuration.
     */
    supportedIdentifiers(): Swift.String[];
    /**
     * The results of the image classification request.
     */
    results: Vision.VNClassificationObservation[]
    constructor();
    /**
     * @paramLabel completionHandler
     */
    constructor(completionHandler: (param0: [Vision.VNRequest, Error])=> void);
}