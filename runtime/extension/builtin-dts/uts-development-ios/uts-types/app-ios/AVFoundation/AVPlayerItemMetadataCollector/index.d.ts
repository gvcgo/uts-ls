import * as ObjectiveC from 'ObjectiveC';
import * as Dispatch from 'Dispatch';
import * as Swift from 'Swift';
import * as AVFoundation from 'AVFoundation';

/**
 * An object used to capture the date range metadata defined for an HTTP Live Streaming asset.
 */
export class AVPlayerItemMetadataCollector extends AVFoundation.AVPlayerItemMediaDataCollector{
    /**
     * Creates a metadata collector to access a stream’s metadata groups matching the specified array of identifiers and classifying labels.
     * @paramLabel identifiers
     * @paramLabel classifyingLabels
     */
    constructor(identifiers: Swift.String[], classifyingLabels: Swift.String[]);
    /**
     * Sets the delegate and a dispatch queue on which the delegate will be called.
     * @paramLabel _
     * @paramLabel queue
     */
    setDelegate(param1: AVFoundation.AVPlayerItemMetadataCollectorPushDelegate, queue: Dispatch.DispatchQueue): void;
    /**
     * Accesses the metadata collector’s delegate object.
     */
    delegate: AVFoundation.AVPlayerItemMetadataCollectorPushDelegate
    /**
     * The dispatch queue on which the delegate’s methods are called.
     */
    delegateQueue: Dispatch.DispatchQueue
    /**
     * Creates a metadata collector to access a stream’s metadata groups matching the specified array of identifiers and classifying labels.
     */
    constructor();
}