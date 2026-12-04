import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as AVFoundation from 'AVFoundation';

/**
 * An object that appends timed metadata groups to an asset writer input.
 */
export class AVAssetWriterInputMetadataAdaptor extends ObjectiveC.NSObject{
    /**
     * Creates a metadata group adaptor to append timed metadata groups to write to an output file.
     * @paramLabel assetWriterInput
     */
    constructor(assetWriterInput: AVFoundation.AVAssetWriterInput);
    /**
     * The input for the metadata adaptor.
     */
    assetWriterInput: AVFoundation.AVAssetWriterInput
    /**
     * Appends a timed metadata group to the adaptor.
     * @paramLabel _
     */
    append(param1: AVFoundation.AVTimedMetadataGroup): Swift.Bool;
}