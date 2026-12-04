import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as AVFoundation from 'AVFoundation';

/**
 * A collection of metadata items associated with a timeline segment.
 */
export class AVMetadataGroup extends ObjectiveC.NSObject{
    /**
     * The array of metadata items associated with the metadata group.
     */
    items: AVFoundation.AVMetadataItem[]
    constructor();
    /**
     * The classifying label associated with the metadata group.
     */
    classifyingLabel: Swift.String
    /**
     * The unique identifier for the metadata group.
     */
    uniqueID: Swift.String
}