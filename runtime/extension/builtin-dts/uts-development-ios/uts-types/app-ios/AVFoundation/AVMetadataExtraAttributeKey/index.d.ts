import * as Swift from 'Swift';
import * as AVFoundation from 'AVFoundation';

/**
 * A structure that defines keys for extra metadata attributes.
 */
export class AVMetadataExtraAttributeKey{
    /**
     * Creates an extra attribute key with a raw string value.
     * @paramLabel _
     */
    constructor(param1: Swift.String);
    /**
     * Creates an extra attribute key with a raw string value.
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.String);
    rawValue: Swift.String
    /**
     * A key that identifies a resource to use as the item’s value.
     */
    static valueURI: AVFoundation.AVMetadataExtraAttributeKey
    /**
     * A key that identifies the base URI the item uses to resolve its related URIs.
     */
    static baseURI: AVFoundation.AVMetadataExtraAttributeKey
    /**
     * A key that identifies more information about the item.
     */
    static info: AVFoundation.AVMetadataExtraAttributeKey
}