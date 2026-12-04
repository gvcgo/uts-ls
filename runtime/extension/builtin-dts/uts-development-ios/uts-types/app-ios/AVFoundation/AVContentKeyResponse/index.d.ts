import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as AVFoundation from 'AVFoundation';

/**
 * An object that encapsulates information about a response to a content decryption key request.
 */
export class AVContentKeyResponse extends ObjectiveC.NSObject{
    /**
     * Creates a content key response with an authorization token.
     * @paramLabel fairPlayStreamingKeyResponseData
     */
    constructor(fairPlayStreamingKeyResponseData: Foundation.Data);
    /**
     * Creates a content key response with an authorization token.
     * @paramLabel clearKeyData
     * @paramLabel initializationVector
     */
    constructor(clearKeyData: Foundation.Data, initializationVector: Foundation.Data);
    /**
     * Creates a content key response with an authorization token.
     * @paramLabel authorizationTokenData
     */
    constructor(authorizationTokenData: Foundation.Data);
    /**
     * Creates a content key response with an authorization token.
     */
    constructor();
}