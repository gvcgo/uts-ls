export * from "./Code"

import * as Swift from 'Swift';
import * as CloudKit from 'CloudKit';
import * as Foundation from 'Foundation';

/**
 * A type that describes a CloudKit error.
 */
export class CKError{
    _nsError: Foundation.NSError
    /**
     * @paramLabel _nsError
     */
    constructor(_nsError: Foundation.NSError);
    /**
     * The error’s domain.
     */
    static errorDomain: Swift.String
    /**
     * A nonrecoverable error that CloudKit encounters.
     */
    static internalError: CloudKit.CKError.Code
    /**
     * An error that occurs when an operation completes with partial failures.
     */
    static partialFailure: CloudKit.CKError.Code
    /**
     * An error that occurs when the network is unavailable.
     */
    static networkUnavailable: CloudKit.CKError.Code
    /**
     * An error that occurs when a network is available, but CloudKit is inaccessible.
     */
    static networkFailure: CloudKit.CKError.Code
    /**
     * An error that occurs when you use an unknown or unauthorized container.
     */
    static badContainer: CloudKit.CKError.Code
    /**
     * An error that occurs when CloudKit is unavailable.
     */
    static serviceUnavailable: CloudKit.CKError.Code
    /**
     * An error that occurs when CloudKit rate-limits requests.
     */
    static requestRateLimited: CloudKit.CKError.Code
    /**
     * An error that occurs when the app is missing a required entitlement.
     */
    static missingEntitlement: CloudKit.CKError.Code
    /**
     * An error that occurs when the user is unauthenticated.
     */
    static notAuthenticated: CloudKit.CKError.Code
    /**
     * An error that occurs when the user doesn’t have permission to save or fetch data.
     */
    static permissionFailure: CloudKit.CKError.Code
    /**
     * An error that occurs when the specified record doesn’t exist.
     */
    static unknownItem: CloudKit.CKError.Code
    /**
     * An error that occurs when the request contains invalid information.
     */
    static invalidArguments: CloudKit.CKError.Code
    /**
     * An error that occurs when CloudKit truncates a query’s results.
     */
    static resultsTruncated: CloudKit.CKError.Code
    /**
     * An error that occurs when CloudKit rejects a record because the server’s version is different.
     */
    static serverRecordChanged: CloudKit.CKError.Code
    /**
     * An error that occurs when CloudKit rejects the request. 
     */
    static serverRejectedRequest: CloudKit.CKError.Code
    /**
     * An error that occurs when the system can’t find the specified asset.
     */
    static assetFileNotFound: CloudKit.CKError.Code
    /**
     * An error that occurs when the system modifies an asset while saving it.
     */
    static assetFileModified: CloudKit.CKError.Code
    /**
     * An error that occurs when the current app version is older than the oldest allowed version.
     */
    static incompatibleVersion: CloudKit.CKError.Code
    /**
     * An error that occurs when the server rejects the request because of a unique constraint violation.
     */
    static constraintViolation: CloudKit.CKError.Code
    /**
     * An error that occurs when an operation cancels.
     */
    static operationCancelled: CloudKit.CKError.Code
    /**
     * An error that occurs when the change token expires.
     */
    static changeTokenExpired: CloudKit.CKError.Code
    /**
     * An error that occurs when the system rejects the entire batch of changes.
     */
    static batchRequestFailed: CloudKit.CKError.Code
    /**
     * An error that occurs when the server is too busy to handle the record zone operation.  
     */
    static zoneBusy: CloudKit.CKError.Code
    /**
     * An error that occurs when the operation can’t complete for the specified database.
     */
    static badDatabase: CloudKit.CKError.Code
    /**
     * An error that occurs when saving a record exceeds the user’s storage quota. 
     */
    static quotaExceeded: CloudKit.CKError.Code
    /**
     * An error that occurs when the specified record zone doesn’t exist. 
     */
    static zoneNotFound: CloudKit.CKError.Code
    /**
     * An error that occurs when a request’s size exceeds the limit.
     */
    static limitExceeded: CloudKit.CKError.Code
    /**
     * An error that occurs when the user deletes a record zone using the Settings app.   
     */
    static userDeletedZone: CloudKit.CKError.Code
    /**
     * An error that occurs when a share has too many participants.
     */
    static tooManyParticipants: CloudKit.CKError.Code
    /**
     * An error that occurs when CloudKit attempts to share a record with an existing share.
     */
    static alreadyShared: CloudKit.CKError.Code
    /**
     * An error that occurs when CloudKit can’t find the target of a reference.
     */
    static referenceViolation: CloudKit.CKError.Code
    /**
     * An error that occurs when CloudKit rejects a request due to a managed-account restriction.
     */
    static managedAccountRestricted: CloudKit.CKError.Code
    /**
     * An error that occurs when the user isn’t a participant of the share. 
     */
    static participantMayNeedVerification: CloudKit.CKError.Code
    /**
     * An error that occurs when CloudKit is unable to maintain the network connection and provide a response. 
     */
    static serverResponseLost: CloudKit.CKError.Code
    /**
     * An error that occurs when the system can’t access the specified asset.
     */
    static assetNotAvailable: CloudKit.CKError.Code
    /**
     * An error that occurs when the user’s iCloud account is temporarily unavailable.
     */
    static accountTemporarilyUnavailable: CloudKit.CKError.Code
    /**
     * The dictionary that contains errors that relate to individual record operations.
     */
    partialErrorsByItemID: 
    /**
     * The original version of the record.
     */
    ancestorRecord: CloudKit.CKRecord
    /**
     * The server’s version of the record.
     */
    serverRecord: CloudKit.CKRecord
    /**
     * The local version of the record that includes any changes.
     */
    clientRecord: CloudKit.CKRecord
    /**
     * The number of seconds to wait before you retry the request.
     */
    retryAfterSeconds: Swift.Double
}