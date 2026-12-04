import * as ObjectiveC from 'ObjectiveC';
import * as Dispatch from 'Dispatch';
import * as Swift from 'Swift';
import * as AVFoundation from 'AVFoundation';

/**
 * An object that vends collections of metadata items that a player item’s tracks carry.
 */
export class AVPlayerItemMetadataOutput extends AVFoundation.AVPlayerItemOutput{
    /**
     * Creates an instance of AVPlayerItemMetadataOutput.
     * @paramLabel identifiers
     */
    constructor(identifiers: Swift.String[]);
    /**
     * Sets the delegate and a dispatch queue on which the delegate is called.
     * @paramLabel _
     * @paramLabel queue
     */
    setDelegate(param1: AVFoundation.AVPlayerItemMetadataOutputPushDelegate, queue: Dispatch.DispatchQueue): void;
    /**
     * The delegate object.
     */
    delegate: AVFoundation.AVPlayerItemMetadataOutputPushDelegate
    /**
     * The dispatch queue on which messages are sent to the delegate.
     */
    delegateQueue: Dispatch.DispatchQueue
    /**
     * The time interval, in seconds, the player item metadata output object messages its delegate earlier than normal.
     */
    advanceIntervalForDelegateInvocation: Swift.Double
    /**
     * Creates an instance of AVPlayerItemMetadataOutput.
     */
    constructor();
}