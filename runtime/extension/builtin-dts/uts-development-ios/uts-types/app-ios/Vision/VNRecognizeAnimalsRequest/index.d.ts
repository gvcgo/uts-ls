import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Vision from 'Vision';

/**
 * A request that recognizes animals in an image.
 */
export class VNRecognizeAnimalsRequest extends Vision.VNImageBasedRequest{
    /**
     * Returns a list of animal identifiers the recognition algorithm supports for the specified revision.
     * @paramLabel forRevision
     */
    static knownAnimalIdentifiers(forRevision: Swift.Int): Vision.VNAnimalIdentifier[];
    /**
     * Returns the identifiers of the animals that the request detects.
     */
    supportedIdentifiers(): Vision.VNAnimalIdentifier[];
    /**
     * The results of the request to recognize animals.
     */
    results: Vision.VNRecognizedObjectObservation[]
    constructor();
    /**
     * @paramLabel completionHandler
     */
    constructor(completionHandler: (param0: [Vision.VNRequest, Error])=> void);
}