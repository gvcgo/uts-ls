import * as ObjectiveC from 'ObjectiveC';
import * as AVFoundation from 'AVFoundation';

/**
 * An object that filters selected information from a metadata item.
 */
export class AVMetadataItemFilter extends ObjectiveC.NSObject{
    /**
     * Returns a metadata filter to use for sharing assets.
     */
    static forSharing(): AVFoundation.AVMetadataItemFilter;
    constructor();
}