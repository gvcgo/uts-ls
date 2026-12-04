export * from "./RecordZoneChange"
export * from "./DatabaseChange"
export * from "./Scope"

import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as CloudKit from 'CloudKit';

/**
 * An object that represents a collection of record zones and subscriptions.
 */
export class CKDatabase extends ObjectiveC.NSObject{
    /**
     * Executes the specified operation in the current database.
     * @paramLabel _
     */
    add(param1: CloudKit.CKDatabaseOperation): void;
    /**
     * The type of database.
     */
    databaseScope: CloudKit.CKDatabase.Scope
    /**
     * Fetches a specific subscription and delivers it to a completion handler.
     * @paramLabel withRecordID
     * @paramLabel completionHandler
     */
    fetch(withRecordID: CloudKit.CKRecord.ID, completionHandler: (param0: [CloudKit.CKRecord, Error])=> void): void;
    /**
     * @paramLabel for
     */
    record(_for: CloudKit.CKRecord.ID): CloudKit.CKRecord;
    /**
     * Saves a specific subscription.
     * @paramLabel _
     * @paramLabel completionHandler
     */
    save(param1: CloudKit.CKRecord, completionHandler: (param0: [CloudKit.CKRecord, Error])=> void): void;
    /**
     * Saves a specific subscription.
     * @paramLabel _
     */
    save(param1: CloudKit.CKRecord): CloudKit.CKRecord;
    /**
     * Deletes a specific subscription and delivers the deleted subscription’s identifier to a completion handler.
     * @paramLabel withRecordID
     * @paramLabel completionHandler
     */
    delete(withRecordID: CloudKit.CKRecord.ID, completionHandler: (param0: [CloudKit.CKRecord.ID, Error])=> void): void;
    /**
     * @paramLabel withID
     */
    deleteRecord(withID: CloudKit.CKRecord.ID): CloudKit.CKRecord.ID;
    /**
     * Searches for records matching a predicate in the specified record zone.
     * @paramLabel _
     * @paramLabel inZoneWith
     * @paramLabel completionHandler
     */
    perform(param1: CloudKit.CKQuery, inZoneWith: CloudKit.CKRecordZone.ID, completionHandler: (param0: [CloudKit.CKRecord[], Error])=> void): void;
    /**
     * Searches for records matching a predicate in the specified record zone.
     * @paramLabel _
     * @paramLabel inZoneWith
     */
    perform(param1: CloudKit.CKQuery, inZoneWith: CloudKit.CKRecordZone.ID): CloudKit.CKRecord[];
    /**
     * Fetches all record zones from the current database.
     * @paramLabel completionHandler
     */
    fetchAllRecordZones(completionHandler: (param0: [CloudKit.CKRecordZone[], Error])=> void): void;
    allRecordZones(): CloudKit.CKRecordZone[];
    /**
     * Fetches a specific subscription and delivers it to a completion handler.
     * @paramLabel withRecordZoneID
     * @paramLabel completionHandler
     */
    fetch(withRecordZoneID: CloudKit.CKRecordZone.ID, completionHandler: (param0: [CloudKit.CKRecordZone, Error])=> void): void;
    /**
     * @paramLabel for
     */
    recordZone(_for: CloudKit.CKRecordZone.ID): CloudKit.CKRecordZone;
    /**
     * Saves a specific subscription.
     * @paramLabel _
     * @paramLabel completionHandler
     */
    save(param1: CloudKit.CKRecordZone, completionHandler: (param0: [CloudKit.CKRecordZone, Error])=> void): void;
    /**
     * Saves a specific subscription.
     * @paramLabel _
     */
    save(param1: CloudKit.CKRecordZone): CloudKit.CKRecordZone;
    /**
     * Deletes a specific subscription and delivers the deleted subscription’s identifier to a completion handler.
     * @paramLabel withRecordZoneID
     * @paramLabel completionHandler
     */
    delete(withRecordZoneID: CloudKit.CKRecordZone.ID, completionHandler: (param0: [CloudKit.CKRecordZone.ID, Error])=> void): void;
    /**
     * @paramLabel withID
     */
    deleteRecordZone(withID: CloudKit.CKRecordZone.ID): CloudKit.CKRecordZone.ID;
    /**
     * Fetches all subscriptions from the current database.
     * @paramLabel completionHandler
     */
    fetchAllSubscriptions(completionHandler: (param0: [CloudKit.CKSubscription[], Error])=> void): void;
    allSubscriptions(): CloudKit.CKSubscription[];
    /**
     * Saves a specific subscription.
     * @paramLabel _
     * @paramLabel completionHandler
     */
    save(param1: CloudKit.CKSubscription, completionHandler: (param0: [CloudKit.CKSubscription, Error])=> void): void;
    /**
     * Saves a specific subscription.
     * @paramLabel _
     */
    save(param1: CloudKit.CKSubscription): CloudKit.CKSubscription;
    /**
     * Searches for records in the specified record zone and returns them to an awaiting caller.
     * @paramLabel matching
     * @paramLabel inZoneWith
     */
    records(matching: CloudKit.CKQuery, inZoneWith: CloudKit.CKRecordZone.ID): CloudKit.CKRecord[];
    /**
     * Fetches a specific subscription and delivers it to a completion handler.
     * @paramLabel withSubscriptionID
     * @paramLabel completionHandler
     */
    fetch(withSubscriptionID: Swift.String, completionHandler: (param0: [CloudKit.CKSubscription, Error])=> void): void;
    /**
     * Fetches a specific subscription and returns it to an awaiting caller.
     * @paramLabel for
     */
    subscription(_for: Swift.String): CloudKit.CKSubscription;
    /**
     * Deletes a specific subscription and delivers the deleted subscription’s identifier to a completion handler.
     * @paramLabel withSubscriptionID
     * @paramLabel completionHandler
     */
    delete(withSubscriptionID: Swift.String, completionHandler: (param0: [Swift.String, Error])=> void): void;
    /**
     * Deletes a specific subscription and returns the deleted subscription’s identifier to an awaiting caller.
     * @paramLabel withID
     */
    deleteSubscription(withID: Swift.String): Swift.String;
    /**
     * @paramLabel configuration
     * @paramLabel group
     * @paramLabel body
     */
    configuredWith<R>(configuration: CloudKit.CKOperation.Configuration, group: CloudKit.CKOperationGroup, body: (param0: (CloudKit.CKDatabase))=> R): R;
    /**
     * @paramLabel configuration
     * @paramLabel group
     * @paramLabel body
     */
    configuredWith<R>(configuration: CloudKit.CKOperation.Configuration, group: CloudKit.CKOperationGroup, body: (param0: (CloudKit.CKDatabase))=> R): R;
    /**
     * Fetches a specific subscription and delivers it to a completion handler.
     * @paramLabel withRecordIDs
     * @paramLabel desiredKeys
     * @paramLabel completionHandler
     */
    fetch(withRecordIDs: CloudKit.CKRecord.ID[], desiredKeys: Swift.String[], completionHandler: (param0: (Swift.Result<, Error>))=> void): void;
    /**
     * Searches for records in the specified record zone and returns them to an awaiting caller.
     * @paramLabel for
     * @paramLabel desiredKeys
     */
    records(_for: CloudKit.CKRecord.ID[], desiredKeys: Swift.String[]): <CloudKit.CKRecord.ID, Swift.Result>;
    /**
     * Modifies the specified records and delivers the results to a completion hander.
     * @paramLabel saving
     * @paramLabel deleting
     * @paramLabel savePolicy
     * @paramLabel atomically
     * @paramLabel completionHandler
     */
    modifyRecords(saving: CloudKit.CKRecord[], deleting: CloudKit.CKRecord.ID[], savePolicy: CloudKit.CKModifyRecordsOperation.RecordSavePolicy, atomically: Swift.Bool, completionHandler: (param0: (Swift.Result<Error>))=> void): void;
    /**
     * Modifies the specified records and delivers the results to a completion hander.
     * @paramLabel saving
     * @paramLabel deleting
     * @paramLabel savePolicy
     * @paramLabel atomically
     */
    modifyRecords(saving: CloudKit.CKRecord[], deleting: CloudKit.CKRecord.ID[], savePolicy: CloudKit.CKModifyRecordsOperation.RecordSavePolicy, atomically: Swift.Bool): [<CloudKit.CKRecord.ID, Swift.Result>, <CloudKit.CKRecord.ID, Swift.Result>];
    /**
     * Fetches a specific subscription and delivers it to a completion handler.
     * @paramLabel withQuery
     * @paramLabel inZoneWith
     * @paramLabel desiredKeys
     * @paramLabel resultsLimit
     * @paramLabel completionHandler
     */
    fetch(withQuery: CloudKit.CKQuery, inZoneWith: CloudKit.CKRecordZone.ID, desiredKeys: Swift.String[], resultsLimit: Swift.Int, completionHandler: (param0: (Swift.Result<Error>))=> void): void;
    /**
     * Fetches a specific subscription and delivers it to a completion handler.
     * @paramLabel withCursor
     * @paramLabel desiredKeys
     * @paramLabel resultsLimit
     * @paramLabel completionHandler
     */
    fetch(withCursor: CloudKit.CKQueryOperation.Cursor, desiredKeys: Swift.String[], resultsLimit: Swift.Int, completionHandler: (param0: (Swift.Result<Error>))=> void): void;
    /**
     * Searches for records in the specified record zone and returns them to an awaiting caller.
     * @paramLabel matching
     * @paramLabel inZoneWith
     * @paramLabel desiredKeys
     * @paramLabel resultsLimit
     */
    records(matching: CloudKit.CKQuery, inZoneWith: CloudKit.CKRecordZone.ID, desiredKeys: Swift.String[], resultsLimit: Swift.Int): [[CloudKit.CKRecord.ID, Swift.Result<CloudKit.CKRecord, Error>][], CloudKit.CKQueryOperation.Cursor];
    /**
     * Searches for records in the specified record zone and returns them to an awaiting caller.
     * @paramLabel continuingMatchFrom
     * @paramLabel desiredKeys
     * @paramLabel resultsLimit
     */
    records(continuingMatchFrom: CloudKit.CKQueryOperation.Cursor, desiredKeys: Swift.String[], resultsLimit: Swift.Int): [[CloudKit.CKRecord.ID, Swift.Result<CloudKit.CKRecord, Error>][], CloudKit.CKQueryOperation.Cursor];
    /**
     * Fetches a specific subscription and delivers it to a completion handler.
     * @paramLabel withRecordZoneIDs
     * @paramLabel completionHandler
     */
    fetch(withRecordZoneIDs: CloudKit.CKRecordZone.ID[], completionHandler: (param0: (Swift.Result<, Error>))=> void): void;
    /**
     * Fetches the specified record zones and returns them to an awaiting caller.
     * @paramLabel for
     */
    recordZones(_for: CloudKit.CKRecordZone.ID[]): <CloudKit.CKRecordZone.ID, Swift.Result>;
    /**
     * Modifies the specified record zones and delivers the results to a completion handler.
     * @paramLabel saving
     * @paramLabel deleting
     * @paramLabel completionHandler
     */
    modifyRecordZones(saving: CloudKit.CKRecordZone[], deleting: CloudKit.CKRecordZone.ID[], completionHandler: (param0: (Swift.Result<Error>))=> void): void;
    /**
     * Modifies the specified record zones and delivers the results to a completion handler.
     * @paramLabel saving
     * @paramLabel deleting
     */
    modifyRecordZones(saving: CloudKit.CKRecordZone[], deleting: CloudKit.CKRecordZone.ID[]): [<CloudKit.CKRecordZone.ID, Swift.Result>, <CloudKit.CKRecordZone.ID, Swift.Result>];
    /**
     * Fetches a specific subscription and delivers it to a completion handler.
     * @paramLabel withSubscriptionIDs
     * @paramLabel completionHandler
     */
    fetch(withSubscriptionIDs: Swift.String[], completionHandler: (param0: (Swift.Result<, Error>))=> void): void;
    /**
     * Fetches the specified subscriptions and returns them to an awaiting caller.
     * @paramLabel for
     */
    subscriptions(_for: Swift.String[]): <Swift.String, Swift.Result>;
    /**
     * Modifies the specified subscriptions and delivers the results to a completion handler.
     * @paramLabel saving
     * @paramLabel deleting
     * @paramLabel completionHandler
     */
    modifySubscriptions(saving: CloudKit.CKSubscription[], deleting: Swift.String[], completionHandler: (param0: (Swift.Result<Error>))=> void): void;
    /**
     * Modifies the specified subscriptions and delivers the results to a completion handler.
     * @paramLabel saving
     * @paramLabel deleting
     */
    modifySubscriptions(saving: CloudKit.CKSubscription[], deleting: Swift.String[]): [<Swift.String, Swift.Result>, <Swift.String, Swift.Result>];
    /**
     * Fetches all modified record zones and delivers them to a completion handler. 
     * @paramLabel since
     * @paramLabel resultsLimit
     * @paramLabel completionHandler
     */
    fetchDatabaseChanges(since: CloudKit.CKServerChangeToken, resultsLimit: Swift.Int, completionHandler: (param0: (Swift.Result<Error>))=> void): void;
    /**
     * Fetches all modified record zones and returns them to an awaiting caller.
     * @paramLabel since
     * @paramLabel resultsLimit
     */
    databaseChanges(since: CloudKit.CKServerChangeToken, resultsLimit: Swift.Int): [CloudKit.CKDatabase.DatabaseChange.Modification[], CloudKit.CKDatabase.DatabaseChange.Deletion[], CloudKit.CKServerChangeToken, Swift.Bool];
    /**
     * Fetches all modified records from a specific record zone and delivers them to a completion handler.
     * @paramLabel inZoneWith
     * @paramLabel since
     * @paramLabel desiredKeys
     * @paramLabel resultsLimit
     * @paramLabel completionHandler
     */
    fetchRecordZoneChanges(inZoneWith: CloudKit.CKRecordZone.ID, since: CloudKit.CKServerChangeToken, desiredKeys: Swift.String[], resultsLimit: Swift.Int, completionHandler: (param0: (Swift.Result<Error>))=> void): void;
    /**
     * Fetches all modified records from a specific record zone and returns them to an awaiting caller.
     * @paramLabel inZoneWith
     * @paramLabel since
     * @paramLabel desiredKeys
     * @paramLabel resultsLimit
     */
    recordZoneChanges(inZoneWith: CloudKit.CKRecordZone.ID, since: CloudKit.CKServerChangeToken, desiredKeys: Swift.String[], resultsLimit: Swift.Int): [<CloudKit.CKRecord.ID, Swift.Result>, CloudKit.CKDatabase.RecordZoneChange.Deletion[], CloudKit.CKServerChangeToken, Swift.Bool];
}