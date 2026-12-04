import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Vision from 'Vision';

export namespace VNVideoProcessor{
    /**
     * An object that defines a frame-based cadence for processing a video stream.
     */
    export class FrameRateCadence extends Vision.VNVideoProcessor.Cadence{
        /**
         * Creates a new frame-based cadence with a frame rate.
         * @paramLabel _
         */
        constructor(param1: Swift.Int);
        /**
         * The frame rate at which to process video.
         */
        frameRate: Swift.Int
    }
}