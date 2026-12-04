export * from "./LookupInfo"

import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as CloudKit from 'CloudKit';

/**
 * The identity of a user.
 */
export class CKUserIdentity extends ObjectiveC.NSObject{
    /**
     * The lookup info for retrieving the user identity.
     */
    lookupInfo: CloudKit.CKUserIdentity.LookupInfo
    /**
     * The user’s name.
     */
    nameComponents: Foundation.PersonNameComponents
    /**
     * The user record ID for the corresponding user record.
     */
    userRecordID: CloudKit.CKRecord.ID
    /**
     * Identifiers that match contacts in the local Contacts database.
     */
    contactIdentifiers: Swift.String[]
    /**
     * A Boolean value that indicates whether the user has an iCloud account.
     */
    hasiCloudAccount: Swift.Bool
}