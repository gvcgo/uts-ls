import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as AVFoundation from 'AVFoundation';

/**
 * A container for scene depth information collected using synchronized capture.
 */
export class AVCaptureSynchronizedDepthData extends AVFoundation.AVCaptureSynchronizedData{
    /**
     * The depth data captured at this synchronization point.
     */
    depthData: AVFoundation.AVDepthData
    /**
     * A Boolean value indicating whether depth data was discarded between capture and processing.
     */
    depthDataWasDropped: Swift.Bool
    /**
     * A value indicating why the capture output failed to deliver depth data, if applicable.
     */
    droppedReason: AVFoundation.AVCaptureOutput.DataDroppedReason
}