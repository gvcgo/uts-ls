import * as Swift from 'Swift';
import * as AVFoundation from 'AVFoundation';

/**
 * A key-delivery method for a content key session.
 */
export class AVContentKeySystem{
    /**
     * Creates a content key system with a string value.
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.String);
    rawValue: Swift.String
    /**
     * A method of key delivery that uses FairPlay Streaming.
     */
    static fairPlayStreaming: AVFoundation.AVContentKeySystem
    /**
     * A method of key delivery that uses a clear key system.
     */
    static clearKey: AVFoundation.AVContentKeySystem
    /**
     * A method of key delivery that uses a token to authorize playback.
     */
    static authorizationToken: AVFoundation.AVContentKeySystem
}