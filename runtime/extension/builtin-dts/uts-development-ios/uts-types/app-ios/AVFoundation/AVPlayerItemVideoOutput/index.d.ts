import * as ObjectiveC from 'ObjectiveC';
import * as Dispatch from 'Dispatch';
import * as CoreVideo from 'CoreVideo';
import * as CoreMedia from 'CoreMedia';
import * as Swift from 'Swift';
import * as AVFoundation from 'AVFoundation';

/**
 * An object that outputs video frames from a player item.
 */
export class AVPlayerItemVideoOutput extends AVFoundation.AVPlayerItemOutput{
    /**
     * Creates a video output object initialized with the specified output settings.
     * @paramLabel pixelBufferAttributes
     */
    constructor(pixelBufferAttributes: );
    /**
     * Creates a video output object initialized with the specified output settings.
     * @paramLabel outputSettings
     */
    constructor(outputSettings: );
    /**
     * Returns a Boolean value that indicates whether video output is available for the specified item time.
     * @paramLabel forItemTime
     */
    hasNewPixelBuffer(forItemTime: CoreMedia.CMTime): Swift.Bool;
    /**
     * Retrieves an image that is appropriate for display at the specified item time, and marks the image as acquired.
     * @paramLabel forItemTime
     * @paramLabel itemTimeForDisplay
     */
    copyPixelBuffer(forItemTime: CoreMedia.CMTime, itemTimeForDisplay: Swift.UnsafeMutablePointer<CoreMedia.CMTime>): CoreVideo.CVBuffer;
    /**
     * Sets the delegate and dispatch queue for the receiver.
     * @paramLabel _
     * @paramLabel queue
     */
    setDelegate(param1: AVFoundation.AVPlayerItemOutputPullDelegate, queue: Dispatch.DispatchQueue): void;
    /**
     * Tells the receiver that the video out put client is entering a quiescent state.
     * @paramLabel withAdvanceInterval
     */
    requestNotificationOfMediaDataChange(withAdvanceInterval: Swift.Double): void;
    /**
     * The delegate for the video output object.
     */
    delegate: AVFoundation.AVPlayerItemOutputPullDelegate
    /**
     * The dispatch queue on which to call delegate methods. 
     */
    delegateQueue: Dispatch.DispatchQueue
    /**
     * Creates a video output object initialized with the specified output settings.
     */
    constructor();
}