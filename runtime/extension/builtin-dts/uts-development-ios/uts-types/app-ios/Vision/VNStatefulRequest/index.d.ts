import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as CoreMedia from 'CoreMedia';
import * as Vision from 'Vision';

/**
 * An abstract request type that builds evidence of a condition over time.
 */
export class VNStatefulRequest extends Vision.VNImageBasedRequest{
    /**
     * Initializes a video-based request.
     * @paramLabel frameAnalysisSpacing
     * @paramLabel completionHandler
     */
    constructor(frameAnalysisSpacing: CoreMedia.CMTime, completionHandler: (param0: [Vision.VNRequest, Error])=> void);
    /**
     * The minimum number of frames a request processes before reporting an observation.
     */
    minimumLatencyFrameCount: Swift.Int
    /**
     * A time value that indicates the interval between analysis operations. 
     */
    frameAnalysisSpacing: CoreMedia.CMTime
    /**
     * A time value that indicates the request’s duration between analysis operations.
     */
    requestFrameAnalysisSpacing: CoreMedia.CMTime
}