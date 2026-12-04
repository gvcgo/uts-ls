import * as ObjectiveC from 'ObjectiveC';
import * as AVFoundation from 'AVFoundation';
import * as Swift from 'Swift';
import * as CoreMedia from 'CoreMedia';

/**
 * A container for video or audio samples collected using synchronized capture.
 */
export class AVCaptureSynchronizedSampleBufferData extends AVFoundation.AVCaptureSynchronizedData{
    /**
     * The depth data captured at this synchronization point.
     */
    sampleBuffer: CoreMedia.CMSampleBuffer
    /**
     * A Boolean value indicating whether sample buffers were discarded between capture and processing.
     */
    sampleBufferWasDropped: Swift.Bool
    /**
     * A value indicating why the capture output failed to deliver sample buffers, if applicable.
     */
    droppedReason: AVFoundation.AVCaptureOutput.DataDroppedReason
}