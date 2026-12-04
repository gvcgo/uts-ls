import * as ObjectiveC from 'ObjectiveC';
import * as Vision from 'Vision';
import * as Swift from 'Swift';

/**
 * An image analysis request that finds facial features like eyes and mouth in an image.
 */
export class VNDetectFaceLandmarksRequest extends Vision.VNImageBasedRequest{
    /**
     * Returns a Boolean value that indicates whether a revision supports a constellation.
     * @paramLabel _
     * @paramLabel supportsConstellation
     */
    static revision(param1: Swift.Int, supportsConstellation: Vision.VNRequestFaceLandmarksConstellation): Swift.Bool;
    /**
     * A variable that describes how a face landmarks request orders or enumerates the resulting features.
     */
    constellation: Vision.VNRequestFaceLandmarksConstellation
    /**
     * The results of the face landmarks request.
     */
    results: Vision.VNFaceObservation[]
    constructor();
    /**
     * @paramLabel completionHandler
     */
    constructor(completionHandler: (param0: [Vision.VNRequest, Error])=> void);
}