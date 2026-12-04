import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Dispatch from 'Dispatch';
import * as AVFoundation from 'AVFoundation';

/**
 * A capture output that records scene depth information on compatible camera devices.
 */
export class AVCaptureDepthDataOutput extends AVFoundation.AVCaptureOutput{
    /**
     * Initializes a depth data output object.
     */
    constructor();
    /**
     * Designates a delegate object to receive depth data and a dispatch queue for delivering that data.
     * @paramLabel _
     * @paramLabel callbackQueue
     */
    setDelegate(param1: AVFoundation.AVCaptureDepthDataOutputDelegate, callbackQueue: Dispatch.DispatchQueue): void;
    /**
     * A delegate object that receives depth data.
     */
    delegate: AVFoundation.AVCaptureDepthDataOutputDelegate
    /**
     * A dispatch queue for delivering depth data.
     */
    delegateCallbackQueue: Dispatch.DispatchQueue
    /**
     * A Boolean value that determines whether the capture output should discard any depth data that is not processed before the next depth data is captured. 
     */
    alwaysDiscardsLateDepthData: Swift.Bool
    /**
     * A Boolean value that determines whether the depth data output should filter depth data to smooth out noise and fill invalid values. 
     */
    isFilteringEnabled: Swift.Bool
}