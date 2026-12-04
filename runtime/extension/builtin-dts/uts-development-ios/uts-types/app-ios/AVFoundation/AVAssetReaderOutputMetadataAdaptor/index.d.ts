import * as ObjectiveC from 'ObjectiveC';
import * as AVFoundation from 'AVFoundation';

/**
 * An object that creates timed metadata group objects for an asset track.
 */
export class AVAssetReaderOutputMetadataAdaptor extends ObjectiveC.NSObject{
    /**
     * Creates an object that reads timed metadata groups from an asset reader output.
     * @paramLabel assetReaderTrackOutput
     */
    constructor(assetReaderTrackOutput: AVFoundation.AVAssetReaderTrackOutput);
    /**
     * The asset reader track output that provides the timed metadata groups.
     */
    assetReaderTrackOutput: AVFoundation.AVAssetReaderTrackOutput
    /**
     * Returns the next timed metadata group for the asset reader output.
     */
    nextTimedMetadataGroup(): AVFoundation.AVTimedMetadataGroup;
}