import * as ObjectiveC from 'ObjectiveC';
import * as Dispatch from 'Dispatch';
import * as Foundation from 'Foundation';
import * as AVFoundation from 'AVFoundation';

/**
 * An object that creates and tracks decryption keys for media data.
 */
export class AVContentKeySession extends ObjectiveC.NSObject{
    /**
     * Creates a content key session to manage a collection of content decryption keys; points to a directory that stores abnormal session termination reports.
     * @paramLabel keySystem
     */
    constructor(keySystem: AVFoundation.AVContentKeySystem);
    /**
     * Creates a content key session to manage a collection of content decryption keys; points to a directory that stores abnormal session termination reports.
     * @paramLabel keySystem
     * @paramLabel storageDirectoryAt
     */
    constructor(keySystem: AVFoundation.AVContentKeySystem, storageDirectoryAt: Foundation.URL);
    /**
     * Sets the session’s delegate object and the dispatch queue on which to call the delegate’s methods.
     * @paramLabel _
     * @paramLabel queue
     */
    setDelegate(param1: AVFoundation.AVContentKeySessionDelegate, queue: Dispatch.DispatchQueue): void;
    /**
     * The content key session’s delegate object.
     */
    delegate: AVFoundation.AVContentKeySessionDelegate
    /**
     * The dispatch queue the session uses to invoke delegate callbacks.
     */
    delegateQueue: Dispatch.DispatchQueue
    /**
     * A URL that points to a writable storage directory.
     */
    storageURL: Foundation.URL
    /**
     * The type of key system used to retrieve keys.
     */
    keySystem: AVFoundation.AVContentKeySystem
    /**
     * Tells the delegate that the session expired as the result of normal, intentional processes.
     */
    expire(): void;
    /**
     * The identifier for the current content protection session.
     */
    contentProtectionSessionIdentifier: Foundation.Data
    /**
     * Tells the delegate to start loading the content decryption key with the specified identifier and initialization data.
     * @paramLabel withIdentifier
     * @paramLabel initializationData
     * @paramLabel options
     */
    processContentKeyRequest(withIdentifier: any, initializationData: Foundation.Data, options: ): void;
    /**
     * Tells the delegate that previously provided response data for a content key request is about to expire.
     * @paramLabel for
     */
    renewExpiringResponseData(_for: AVFoundation.AVContentKeyRequest): void;
    /**
     * Creates a secure server playback context that the client sends to the key server to get an expiration date for the given persistable content key data.
     * @paramLabel ofPersistableContentKey
     * @paramLabel completionHandler
     */
    makeSecureTokenForExpirationDate(ofPersistableContentKey: Foundation.Data, completionHandler: (param0: [Foundation.Data, Error])=> void): void;
    /**
     * Creates a secure server playback context that the client sends to the key server to get an expiration date for the given persistable content key data.
     * @paramLabel ofPersistableContentKey
     */
    makeSecureTokenForExpirationDate(ofPersistableContentKey: Foundation.Data): Foundation.Data;
    /**
     * Invalidates the persistable content key and creates a secure server playback context (SPC) to verify the outcome of an invalidation request.
     * @paramLabel _
     * @paramLabel options
     * @paramLabel completionHandler
     */
    invalidatePersistableContentKey(param1: Foundation.Data, options: , completionHandler: (param0: [Foundation.Data, Error])=> void): void;
    /**
     * Invalidates the persistable content key and creates a secure server playback context (SPC) to verify the outcome of an invalidation request.
     * @paramLabel _
     * @paramLabel options
     */
    invalidatePersistableContentKey(param1: Foundation.Data, options: ): Foundation.Data;
    /**
     * Invalidates all of an app’s persistable content keys and creates a secure server playback context (SPC) to verify the outcome of an invalidation request. 
     * @paramLabel forApp
     * @paramLabel options
     * @paramLabel completionHandler
     */
    invalidateAllPersistableContentKeys(forApp: Foundation.Data, options: , completionHandler: (param0: [Foundation.Data, Error])=> void): void;
    /**
     * Invalidates all of an app’s persistable content keys and creates a secure server playback context (SPC) to verify the outcome of an invalidation request. 
     * @paramLabel forApp
     * @paramLabel options
     */
    invalidateAllPersistableContentKeys(forApp: Foundation.Data, options: ): Foundation.Data;
    /**
     * Tells the delegate that the specified recipient should have access to the decryption keys loaded with the session.
     * @paramLabel _
     */
    addContentKeyRecipient(param1: AVFoundation.AVContentKeyRecipient): void;
    /**
     * Tells the delegate to remove the specified recipient.
     * @paramLabel _
     */
    removeContentKeyRecipient(param1: AVFoundation.AVContentKeyRecipient): void;
    /**
     * An array of content key recipients.
     */
    contentKeyRecipients: AVFoundation.AVContentKeyRecipient[]
    /**
     * Returns the expired session reports for content key sessions created with the specified app identifier.
     * @paramLabel withAppIdentifier
     * @paramLabel storageDirectoryAt
     */
    static pendingExpiredSessionReports(withAppIdentifier: Foundation.Data, storageDirectoryAt: Foundation.URL): Foundation.Data[];
    /**
     * Removes expired session reports from storage.
     * @paramLabel _
     * @paramLabel withAppIdentifier
     * @paramLabel storageDirectoryAt
     */
    static removePendingExpiredSessionReports(param1: Foundation.Data[], withAppIdentifier: Foundation.Data, storageDirectoryAt: Foundation.URL): void;
}