import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

/**
 * 
 defines these string constants for specifying the service type of a stream.
 */
export class StreamNetworkServiceTypeValue{
    /**
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.String);
    rawValue: Swift.String
    /**
     * Specifies that the stream is providing VoIP service.
     */
    static voIP: Foundation.StreamNetworkServiceTypeValue
    /**
     * Specifies that the stream is providing video service.
     */
    static video: Foundation.StreamNetworkServiceTypeValue
    /**
     * Specifies that the stream is providing a background service.
     */
    static background: Foundation.StreamNetworkServiceTypeValue
    /**
     * Specifies that the stream is providing voice service.
     */
    static voice: Foundation.StreamNetworkServiceTypeValue
    static callSignaling: Foundation.StreamNetworkServiceTypeValue
}