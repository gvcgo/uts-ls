import * as ObjectiveC from 'ObjectiveC';
import * as Dispatch from 'Dispatch';
import * as Foundation from 'Foundation';
import * as AVFoundation from 'AVFoundation';
import * as Swift from 'Swift';
import * as CoreMedia from 'CoreMedia';

/**
 * An object used to synchronize multiple queued sample buffers to a single timeline.
 */
export class AVSampleBufferRenderSynchronizer extends ObjectiveC.NSObject{
    /**
     * The synchronizer’s rendering timebase which determines how it interprets timestamps.
     */
    timebase: CoreMedia.CMTimebase
    /**
     * The current playback rate.
     */
    rate: Swift.Float
    /**
     * Returns the current time of the synchronizer.
     */
    currentTime(): CoreMedia.CMTime;
    /**
     * Sets the playback rate and the relationship between the current time and host time.
     * @paramLabel _
     * @paramLabel time
     */
    setRate(param1: Swift.Float, time: CoreMedia.CMTime): void;
    /**
     * Sets the playback rate and the relationship between the current time and host time.
     * @paramLabel _
     * @paramLabel time
     * @paramLabel atHostTime
     */
    setRate(param1: Swift.Float, time: CoreMedia.CMTime, atHostTime: CoreMedia.CMTime): void;
    /**
     * A Boolean value that Indicates whether the playback should start immediately on rate change requests.
     */
    delaysRateChangeUntilHasSufficientMediaData: Swift.Bool
    constructor();
    /**
     * The synchronizer’s rendering rate changed.
     */
    static rateDidChangeNotification: Foundation.NSNotification.Name
    /**
     * An array of queued sample buffer renderers currently attached to the synchronizer.
     */
    renderers: AVFoundation.AVQueuedSampleBufferRendering[]
    /**
     * Adds a renderer to the list of renderers under the synchronizer's control.
     * @paramLabel _
     */
    addRenderer(param1: AVFoundation.AVQueuedSampleBufferRendering): void;
    /**
     * Removes a renderer from the synchronizer.
     * @paramLabel _
     * @paramLabel at
     * @paramLabel completionHandler
     */
    removeRenderer(param1: AVFoundation.AVQueuedSampleBufferRendering, at: CoreMedia.CMTime, completionHandler: (param0: (Swift.Bool))=> void): void;
    /**
     * Removes a renderer from the synchronizer.
     * @paramLabel _
     * @paramLabel at
     */
    removeRenderer(param1: AVFoundation.AVQueuedSampleBufferRendering, at: CoreMedia.CMTime): Swift.Bool;
    /**
     * Requests invocation of a block during rendering at specified time intervals.
     * @paramLabel forInterval
     * @paramLabel queue
     * @paramLabel using
     */
    addPeriodicTimeObserver(forInterval: CoreMedia.CMTime, queue: Dispatch.DispatchQueue, using: (param0: (CoreMedia.CMTime))=> void): any;
    /**
     * Requests invocation of a block when specified times are traversed during normal rendering.
     * @paramLabel forTimes
     * @paramLabel queue
     * @paramLabel using
     */
    addBoundaryTimeObserver(forTimes: Foundation.NSValue[], queue: Dispatch.DispatchQueue, using: (param0: void)=> void): any;
    /**
     * Cancels the specified time observer.
     * @paramLabel _
     */
    removeTimeObserver(param1: any): void;
}