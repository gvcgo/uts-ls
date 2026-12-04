import * as ObjectiveC from 'ObjectiveC';
import * as Vision from 'Vision';

export namespace VNVideoProcessor{
    /**
     * An object that defines a video processor’s configuration options.
     */
    export class RequestProcessingOptions extends ObjectiveC.NSObject{
        /**
         * The cadence the video processor maintains to process the request.
         */
        cadence: Vision.VNVideoProcessor.Cadence
        constructor();
    }
}