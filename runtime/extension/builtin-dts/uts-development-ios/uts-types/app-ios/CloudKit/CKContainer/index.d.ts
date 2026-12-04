export * from "./Application"
export * from "./ApplicationPermissionStatus"
export * from "./ApplicationPermissions"

import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as CloudKit from 'CloudKit';

/**
 * A conduit to your app’s databases.
 */
export class CKContainer extends ObjectiveC.NSObject{
    static default(): CloudKit.CKContainer;
    /**
     * Creates a container for the specified identifier.
     * @paramLabel identifier
     */
    constructor(identifier: Swift.String);
    /**
     * The container’s unique identifier.
     */
    containerIdentifier: Swift.String
    /**
     * Adds an operation to the container’s queue.
     * @paramLabel _
     */
    add(param1: CloudKit.CKOperation): void;
    /**
     * The user’s private database.
     */
    privateCloudDatabase: CloudKit.CKDatabase
    /**
     * The app’s public database.
     */
    publicCloudDatabase: CloudKit.CKDatabase
    /**
     * The database that contains shared data.
     */
    sharedCloudDatabase: CloudKit.CKDatabase
    /**
     * Returns the database with the specified scope.
     * @paramLabel with
     */
    database(_with: CloudKit.CKDatabase.Scope): CloudKit.CKDatabase;
    /**
     * Determines whether the system can access the user’s iCloud account. 
     * @paramLabel completionHandler
     */
    accountStatus(completionHandler: (param0: [CloudKit.CKAccountStatus, Error])=> void): void;
    /**
     * Determines whether the system can access the user’s iCloud account. 
     */
    accountStatus(): CloudKit.CKAccountStatus;
    /**
     * Determines the authorization status of the specified permission.
     * @paramLabel forApplicationPermission
     * @paramLabel completionHandler
     */
    status(forApplicationPermission: CloudKit.CKContainer.ApplicationPermissions, completionHandler: (param0: [CloudKit.CKContainer.ApplicationPermissionStatus, Error])=> void): void;
    /**
     * @paramLabel for
     */
    applicationPermissionStatus(_for: CloudKit.CKContainer.ApplicationPermissions): CloudKit.CKContainer.ApplicationPermissionStatus;
    /**
     * Prompts the user to authorize the specified permission.  
     * @paramLabel _
     * @paramLabel completionHandler
     */
    requestApplicationPermission(param1: CloudKit.CKContainer.ApplicationPermissions, completionHandler: (param0: [CloudKit.CKContainer.ApplicationPermissionStatus, Error])=> void): void;
    /**
     * Prompts the user to authorize the specified permission.  
     * @paramLabel _
     */
    requestApplicationPermission(param1: CloudKit.CKContainer.ApplicationPermissions): CloudKit.CKContainer.ApplicationPermissionStatus;
    /**
     * Fetches the user record ID of the current user.
     * @paramLabel completionHandler
     */
    fetchUserRecordID(completionHandler: (param0: [CloudKit.CKRecord.ID, Error])=> void): void;
    userRecordID(): CloudKit.CKRecord.ID;
    /**
     * Fetches all user identities that match entries in the user’s Contacts.
     * @paramLabel completionHandler
     */
    discoverAllIdentities(completionHandler: (param0: [CloudKit.CKUserIdentity[], Error])=> void): void;
    allUserIdentitiesFromContacts(): CloudKit.CKUserIdentity[];
    /**
     * Fetches the user identity for the specified user record ID.
     * @paramLabel withEmailAddress
     * @paramLabel completionHandler
     */
    discoverUserIdentity(withEmailAddress: Swift.String, completionHandler: (param0: [CloudKit.CKUserIdentity, Error])=> void): void;
    /**
     * @paramLabel forEmailAddress
     */
    userIdentity(forEmailAddress: Swift.String): CloudKit.CKUserIdentity;
    /**
     * Fetches the user identity for the specified user record ID.
     * @paramLabel withPhoneNumber
     * @paramLabel completionHandler
     */
    discoverUserIdentity(withPhoneNumber: Swift.String, completionHandler: (param0: [CloudKit.CKUserIdentity, Error])=> void): void;
    /**
     * @paramLabel forPhoneNumber
     */
    userIdentity(forPhoneNumber: Swift.String): CloudKit.CKUserIdentity;
    /**
     * Fetches the user identity for the specified user record ID.
     * @paramLabel withUserRecordID
     * @paramLabel completionHandler
     */
    discoverUserIdentity(withUserRecordID: CloudKit.CKRecord.ID, completionHandler: (param0: [CloudKit.CKUserIdentity, Error])=> void): void;
    /**
     * @paramLabel forUserRecordID
     */
    userIdentity(forUserRecordID: CloudKit.CKRecord.ID): CloudKit.CKUserIdentity;
    /**
     * Fetches the share participant with the specified user record ID.
     * @paramLabel withEmailAddress
     * @paramLabel completionHandler
     */
    fetchShareParticipant(withEmailAddress: Swift.String, completionHandler: (param0: [CloudKit.CKShare.Participant, Error])=> void): void;
    /**
     * @paramLabel forEmailAddress
     */
    shareParticipant(forEmailAddress: Swift.String): CloudKit.CKShare.Participant;
    /**
     * Fetches the share participant with the specified user record ID.
     * @paramLabel withPhoneNumber
     * @paramLabel completionHandler
     */
    fetchShareParticipant(withPhoneNumber: Swift.String, completionHandler: (param0: [CloudKit.CKShare.Participant, Error])=> void): void;
    /**
     * @paramLabel forPhoneNumber
     */
    shareParticipant(forPhoneNumber: Swift.String): CloudKit.CKShare.Participant;
    /**
     * Fetches the share participant with the specified user record ID.
     * @paramLabel withUserRecordID
     * @paramLabel completionHandler
     */
    fetchShareParticipant(withUserRecordID: CloudKit.CKRecord.ID, completionHandler: (param0: [CloudKit.CKShare.Participant, Error])=> void): void;
    /**
     * @paramLabel forUserRecordID
     */
    shareParticipant(forUserRecordID: CloudKit.CKRecord.ID): CloudKit.CKShare.Participant;
    /**
     * Fetches the share metadata for the specified share URL.
     * @paramLabel with
     * @paramLabel completionHandler
     */
    fetchShareMetadata(_with: Foundation.URL, completionHandler: (param0: [CloudKit.CKShare.Metadata, Error])=> void): void;
    /**
     * @paramLabel for
     */
    shareMetadata(_for: Foundation.URL): CloudKit.CKShare.Metadata;
    /**
     * Accepts the specified share metadata.
     * @paramLabel _
     * @paramLabel completionHandler
     */
    accept(param1: CloudKit.CKShare.Metadata, completionHandler: (param0: [CloudKit.CKShare, Error])=> void): void;
    /**
     * Accepts the specified share metadata.
     * @paramLabel _
     */
    accept(param1: CloudKit.CKShare.Metadata): CloudKit.CKShare;
    /**
     * Fetches the IDs of any long-lived operations that are running.
     * @paramLabel completionHandler
     */
    fetchAllLongLivedOperationIDs(completionHandler: (param0: [Swift.String[], Error])=> void): void;
    allLongLivedOperationIDs(): Swift.String[];
    /**
     * Fetches the long-lived operation for the specified operation ID.
     * @paramLabel withID
     * @paramLabel completionHandler
     */
    fetchLongLivedOperation(withID: Swift.String, completionHandler: (param0: [CloudKit.CKOperation, Error])=> void): void;
    /**
     * @paramLabel for
     */
    longLivedOperation(_for: Swift.String): CloudKit.CKOperation;
    /**
     * @paramLabel configuration
     * @paramLabel group
     * @paramLabel body
     */
    configuredWith<R>(configuration: CloudKit.CKOperation.Configuration, group: CloudKit.CKOperationGroup, body: (param0: (CloudKit.CKContainer))=> R): R;
    /**
     * @paramLabel configuration
     * @paramLabel group
     * @paramLabel body
     */
    configuredWith<R>(configuration: CloudKit.CKOperation.Configuration, group: CloudKit.CKOperationGroup, body: (param0: (CloudKit.CKContainer))=> R): R;
    /**
     * @paramLabel forEmailAddresses
     * @paramLabel completionHandler
     */
    discoverUserIdentities(forEmailAddresses: Swift.String[], completionHandler: (param0: (Swift.Result<, Error>))=> void): void;
    /**
     * @paramLabel forEmailAddresses
     */
    userIdentities(forEmailAddresses: Swift.String[]): ;
    /**
     * @paramLabel forPhoneNumbers
     * @paramLabel completionHandler
     */
    discoverUserIdentities(forPhoneNumbers: Swift.String[], completionHandler: (param0: (Swift.Result<, Error>))=> void): void;
    /**
     * @paramLabel forPhoneNumbers
     */
    userIdentities(forPhoneNumbers: Swift.String[]): ;
    /**
     * @paramLabel forUserRecordIDs
     * @paramLabel completionHandler
     */
    discoverUserIdentities(forUserRecordIDs: CloudKit.CKRecord.ID[], completionHandler: (param0: (Swift.Result<, Error>))=> void): void;
    /**
     * @paramLabel forUserRecordIDs
     */
    userIdentities(forUserRecordIDs: CloudKit.CKRecord.ID[]): ;
    /**
     * @paramLabel forEmailAddresses
     * @paramLabel completionHandler
     */
    fetchShareParticipants(forEmailAddresses: Swift.String[], completionHandler: (param0: (Swift.Result<, Error>))=> void): void;
    /**
     * @paramLabel forEmailAddresses
     */
    shareParticipants(forEmailAddresses: Swift.String[]): <Swift.String, Swift.Result>;
    /**
     * @paramLabel forPhoneNumbers
     * @paramLabel completionHandler
     */
    fetchShareParticipants(forPhoneNumbers: Swift.String[], completionHandler: (param0: (Swift.Result<, Error>))=> void): void;
    /**
     * @paramLabel forPhoneNumbers
     */
    shareParticipants(forPhoneNumbers: Swift.String[]): <Swift.String, Swift.Result>;
    /**
     * @paramLabel forUserRecordIDs
     * @paramLabel completionHandler
     */
    fetchShareParticipants(forUserRecordIDs: CloudKit.CKRecord.ID[], completionHandler: (param0: (Swift.Result<, Error>))=> void): void;
    /**
     * @paramLabel forUserRecordIDs
     */
    shareParticipants(forUserRecordIDs: CloudKit.CKRecord.ID[]): <CloudKit.CKRecord.ID, Swift.Result>;
    /**
     * @paramLabel for
     * @paramLabel completionHandler
     */
    fetchShareMetadatas(_for: Foundation.URL[], completionHandler: (param0: (Swift.Result<, Error>))=> void): void;
    /**
     * @paramLabel for
     */
    shareMetadatas(_for: Foundation.URL[]): <Foundation.URL, Swift.Result>;
    /**
     * Accepts the specified share metadata.
     * @paramLabel _
     * @paramLabel completionHandler
     */
    accept(param1: CloudKit.CKShare.Metadata[], completionHandler: (param0: (Swift.Result<, Error>))=> void): void;
    /**
     * Accepts the specified share metadata.
     * @paramLabel _
     */
    accept(param1: CloudKit.CKShare.Metadata[]): <CloudKit.CKShare.Metadata, Swift.Result>;
}