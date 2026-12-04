export * from "./TextStylingResolution"

import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as Dispatch from 'Dispatch';
import * as AVFoundation from 'AVFoundation';

/**
 * An object that vends attributed strings for media with a legible characteristic.
 */
export class AVPlayerItemLegibleOutput extends AVFoundation.AVPlayerItemOutput{
    /**
     * Sets the receiver's delegate and a dispatch queue on which the delegate is called.
     * @paramLabel _
     * @paramLabel queue
     */
    setDelegate(param1: AVFoundation.AVPlayerItemLegibleOutputPushDelegate, queue: Dispatch.DispatchQueue): void;
    /**
     * The delegate of the output class.
     */
    delegate: AVFoundation.AVPlayerItemLegibleOutputPushDelegate
    /**
     * The dispatch queue on which the delegate is called.
     */
    delegateQueue: Dispatch.DispatchQueue
    /**
     * The time interval, in seconds, that a player item legible output object messages its delegate earlier than normal.
     */
    advanceIntervalForDelegateInvocation: Swift.Double
    /**
     * Creates an initialized legible-output object.
     */
    constructor();
    /**
     * Creates an initialized legible-output object.
     * @paramLabel mediaSubtypesForNativeRepresentation
     */
    constructor(mediaSubtypesForNativeRepresentation: Foundation.NSNumber[]);
    /**
     * A string identifier indicating the degree of text styling to be applied to attributed strings vended by the  object.
     */
    textStylingResolution: AVFoundation.AVPlayerItemLegibleOutput.TextStylingResolution
}