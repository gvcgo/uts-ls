import * as Swift from 'Swift';
import * as Vision from 'Vision';

/**
 * Options to pass to the video processor when adding requests.
 */
export class VNVideoProcessingOption{
    /**
     * Creates an option with a string value.
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.String);
    rawValue: Swift.String
    /**
     * A value that indicates the video frame cadence at which to perform the video processing.
     */
    static frameCadence: Vision.VNVideoProcessingOption
    /**
     * A value that indicates that the video processor should perform a request every 
-seconds.
     */
    static timeInterval: Vision.VNVideoProcessingOption
}