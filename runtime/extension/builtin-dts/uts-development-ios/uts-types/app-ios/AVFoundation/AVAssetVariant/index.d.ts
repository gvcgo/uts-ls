export * from "./AudioAttributes"
export * from "./VideoAttributes"

import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as AVFoundation from 'AVFoundation';

/**
 * An object that represents a bit rate variant.
 */
export class AVAssetVariant extends ObjectiveC.NSObject{
    /**
     * The audio rendition attributes for the variant.
     */
    videoAttributes: AVFoundation.AVAssetVariant.VideoAttributes
    /**
     * The audio rendition attributes for the variant.
     */
    audioAttributes: AVFoundation.AVAssetVariant.AudioAttributes
    /**
     * The peak bit rate for the variant.
     */
    peakBitRate: Swift.Double
    /**
     * The average bit rate for the variant.
     */
    averageBitRate: Swift.Double
}