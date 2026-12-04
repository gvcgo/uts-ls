import * as Swift from 'Swift';
import * as AVFoundation from 'AVFoundation';

/**
 * Restrictions to use when resolving references to external media data.
 */
export class AVAssetReferenceRestrictions{
    /**
     * Creates reference restrictions with an integer value.
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.UInt);
    rawValue: Swift.UInt
    /**
     * A remote asset shouldn’t follow references to local media.
     */
    static forbidRemoteReferenceToLocal: AVFoundation.AVAssetReferenceRestrictions
    /**
     * A local asset shouldn’t follow references to remote media.
     */
    static forbidLocalReferenceToRemote: AVFoundation.AVAssetReferenceRestrictions
    /**
     * A remote asset shouldn’t follow references to remote media data stored at a different host.
     */
    static forbidCrossSiteReference: AVFoundation.AVAssetReferenceRestrictions
    /**
     * A local asset shouldn’t follow references to local media data stored outside its container file.
     */
    static forbidLocalReferenceToLocal: AVFoundation.AVAssetReferenceRestrictions
    /**
     * The asset can only reference media stored within its container file.
     */
    static forbidAll: AVFoundation.AVAssetReferenceRestrictions
    /**
     * The asset should use the default reference restrictions policy.
     */
    static defaultPolicy: AVFoundation.AVAssetReferenceRestrictions
}