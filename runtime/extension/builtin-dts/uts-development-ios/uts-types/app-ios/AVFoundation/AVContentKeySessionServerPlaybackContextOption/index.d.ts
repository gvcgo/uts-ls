import * as Swift from 'Swift';
import * as AVFoundation from 'AVFoundation';

/**
 * Options for specifying additional information for generating server playback context (SPC).
 */
export class AVContentKeySessionServerPlaybackContextOption{
    /**
     * Creates a playback context options structure with the specified raw value.
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.String);
    rawValue: Swift.String
    /**
     * Specifies the versions of the content protection protocols supported by the application.
     */
    static protocolVersions: AVFoundation.AVContentKeySessionServerPlaybackContextOption
    /**
     * Specifies a nonce to include in the secure server playback context (SPC) to prevent replay attacks.
     */
    static serverChallenge: AVFoundation.AVContentKeySessionServerPlaybackContextOption
}