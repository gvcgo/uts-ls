import * as Dispatch from 'Dispatch';
import * as Swift from 'Swift';
import * as AVFoundation from 'AVFoundation';
import * as CoreMedia from 'CoreMedia';

/**
 * Methods you can implement to enqueue sample buffers for presentation.
 */
export interface AVQueuedSampleBufferRendering<AVQueuedSampleBufferRendering> extends NSObjectProtocol{
    /**
     * The timebase for a renderer.
     */
    timebase: CoreMedia.CMTimebase
    /**
     * Sends a sample buffer to the queue for rendering.
     * @paramLabel _
     */
    enqueue<AVQueuedSampleBufferRendering>(param1: CoreMedia.CMSampleBuffer): void;
    /**
     * Discards all pending enqueued sample buffers.
     */
    flush<AVQueuedSampleBufferRendering>(): void;
    /**
     * A Boolean value that indicates whether the receiver is able to accept more sample buffers.
     */
    isReadyForMoreMediaData: Swift.Bool
    /**
     * Tells the target to invoke a client-supplied block in order to gather sample buffers for playback.
     * @paramLabel on
     * @paramLabel using
     */
    requestMediaDataWhenReady<AVQueuedSampleBufferRendering>(on: Dispatch.DispatchQueue, using: (param0: void)=> void): void;
    /**
     * Cancels any current 
 call.
     */
    stopRequestingMediaData<AVQueuedSampleBufferRendering>(): void;
    /**
     * A Boolean value that indicates whether the enqued media meets the required preroll level for reliable playback.
     */
    hasSufficientMediaDataForReliablePlaybackStart: Swift.Bool
}