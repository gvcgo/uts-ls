import * as Swift from 'Swift';
import * as AVFoundation from 'AVFoundation';

/**
 * Constants that define eviction priorities for a storage management policy.
 */
export class AVAssetDownloadedAssetEvictionPriority{
    /**
     * Creates an eviction priority with a string.
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.String);
    rawValue: Swift.String
    /**
     * An eviction priority that indicates that this asset is important and the system should evict lower-priority assets first.
     */
    static important: AVFoundation.AVAssetDownloadedAssetEvictionPriority
    /**
     * The default eviction priority.
     */
    static default: AVFoundation.AVAssetDownloadedAssetEvictionPriority
}