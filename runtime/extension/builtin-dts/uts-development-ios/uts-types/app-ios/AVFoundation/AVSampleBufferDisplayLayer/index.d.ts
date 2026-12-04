import * as ObjectiveC from 'ObjectiveC';
import * as QuartzCore from 'QuartzCore';
import * as Dispatch from 'Dispatch';
import * as Swift from 'Swift';
import * as AVFoundation from 'AVFoundation';
import * as CoreMedia from 'CoreMedia';

/**
 * An object that displays compressed or uncompressed video frames.
 */
export class AVSampleBufferDisplayLayer extends QuartzCore.CALayer{
    /**
     * The layer's control timebase, which governs how timestamps are interpreted.
     */
    controlTimebase: CoreMedia.CMTimebase
    /**
     * A string defining how the video is displayed within the bounds rect of a sample buffer display layer.
     */
    videoGravity: AVFoundation.AVLayerVideoGravity
    constructor();
    /**
     * @paramLabel layer
     */
    constructor(layer: any);
    /**
     * The ability of the display layer to be used for enqueuing sample buffers.
     */
    status: AVFoundation.AVQueuedSampleBufferRenderingStatus
    /**
     * The error that caused the failure.
     */
    error: Error
    /**
     * Sends a sample buffer for display.
     * @paramLabel _
     */
    enqueue(param1: CoreMedia.CMSampleBuffer): void;
    /**
     * Instructs the layer to discard any enqueued sample buffers that are pending.
     */
    flush(): void;
    /**
     * Instructs the layer to discard pending enqueued sample buffers and remove any currently displayed image.
     */
    flushAndRemoveImage(): void;
    /**
     * A Boolean value that indicates whether the layer needs to flush its state to continue decoding frames.
     */
    requiresFlushToResumeDecoding: Swift.Bool
    /**
     * A Boolean value that indicates the readiness of the layer to accept more sample buffers.
     */
    isReadyForMoreMediaData: Swift.Bool
    /**
     * Instructs the target to invoke a client-supplied block repeatedly, at its convenience, in order to gather sample buffers for display.
     * @paramLabel on
     * @paramLabel using
     */
    requestMediaDataWhenReady(on: Dispatch.DispatchQueue, using: (param0: void)=> void): void;
    /**
     * Cancels any current media data request.
     */
    stopRequestingMediaData(): void;
    /**
     * A Boolean value that indicates whether the layer protects against screen capture.
     */
    preventsCapture: Swift.Bool
    /**
     * A Boolean value that indicates whether the layer prevents the system from sleeping during video playback.
     */
    preventsDisplaySleepDuringVideoPlayback: Swift.Bool
    /**
     * A Boolean value that indicates whether the system obscures decoded output due to insufficient external protection on the current device.
     */
    isOutputObscuredDueToInsufficientExternalProtection: Swift.Bool
}