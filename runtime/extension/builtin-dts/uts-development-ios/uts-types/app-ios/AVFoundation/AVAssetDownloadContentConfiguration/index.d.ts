import * as ObjectiveC from 'ObjectiveC';
import * as AVFoundation from 'AVFoundation';

/**
 * A configuration object that contains variant qualifiers and media options.
 */
export class AVAssetDownloadContentConfiguration extends ObjectiveC.NSObject{
    /**
     * The variant qualifiers for this configuration.
     */
    variantQualifiers: AVFoundation.AVAssetVariantQualifier[]
    /**
     * The media selections of an asset that a task downloads.
     */
    mediaSelections: AVFoundation.AVMediaSelection[]
    constructor();
}