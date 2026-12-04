export * from "./Status"
export * from "./RetryReason"

import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as AVFoundation from 'AVFoundation';

/**
 * An object that encapsulates information about a content decryption key request issued from a content key session object.
 */
export class AVContentKeyRequest extends ObjectiveC.NSObject{
    /**
     * The current state of the content key request.
     */
    status: AVFoundation.AVContentKeyRequest.Status
    /**
     * The error description for a failed key request.
     */
    error: Error
    /**
     * The identifier for the content key.
     */
    identifier: any
    /**
     * The data used to obtain a key response.
     */
    initializationData: Foundation.Data
    /**
     * A dictionary of options used to initialize key loading.
     */
    options: 
    /**
     * The content key request used to create a persistable content key or respond to a previous request with a persistable content key.
     */
    canProvidePersistableContentKey: Swift.Bool
    /**
     * The requested content key specifier.
     */
    contentKeySpecifier: AVFoundation.AVContentKeySpecifier
    /**
     * The generated content key.
     */
    contentKey: AVFoundation.AVContentKey
    /**
     * Obtains encrypted key request data for a specific combination of app and content.
     * @paramLabel forApp
     * @paramLabel contentIdentifier
     * @paramLabel options
     * @paramLabel completionHandler
     */
    makeStreamingContentKeyRequestData(forApp: Foundation.Data, contentIdentifier: Foundation.Data, options: , completionHandler: (param0: [Foundation.Data, Error])=> void): void;
    /**
     * Obtains encrypted key request data for a specific combination of app and content.
     * @paramLabel forApp
     * @paramLabel contentIdentifier
     * @paramLabel options
     */
    makeStreamingContentKeyRequestData(forApp: Foundation.Data, contentIdentifier: Foundation.Data, options: ): Foundation.Data;
    /**
     * Sends the specified content key response to the receiver for processing.
     * @paramLabel _
     */
    processContentKeyResponse(param1: AVFoundation.AVContentKeyResponse): void;
    /**
     * Tells the receiver that the app was unable to obtain a content key response.
     * @paramLabel _
     */
    processContentKeyResponseError(param1: Error): void;
    /**
     * Tells the receiver that the app requires a persistable content key request object for processing.
     */
    respondByRequestingPersistableContentKeyRequest(): void;
    /**
     * Tells the receiver that the app requires a persistable content key request object for processing.
     */
    respondByRequestingPersistableContentKeyRequestAndReturnError(): void;
    constructor();
    /**
     * A Boolean value that indicates whether the content key request renews previously provided response data.
     */
    renewsExpiringResponseData: Swift.Bool
}