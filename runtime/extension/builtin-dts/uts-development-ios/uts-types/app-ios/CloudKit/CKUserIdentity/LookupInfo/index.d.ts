import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as CloudKit from 'CloudKit';

export namespace CKUserIdentity{
    /**
     * The criteria to use when searching for discoverable iCloud users.
     */
    export class LookupInfo extends ObjectiveC.NSObject{
        /**
         * Creates a lookup info for the specified user record ID.
         * @paramLabel emailAddress
         */
        constructor(emailAddress: Swift.String);
        /**
         * Creates a lookup info for the specified user record ID.
         * @paramLabel phoneNumber
         */
        constructor(phoneNumber: Swift.String);
        /**
         * Creates a lookup info for the specified user record ID.
         * @paramLabel userRecordID
         */
        constructor(userRecordID: CloudKit.CKRecord.ID);
        /**
         * Returns an array of lookup infos for the specifed user record IDs.
         * @paramLabel withEmails
         */
        static lookupInfos(withEmails: Swift.String[]): CloudKit.CKUserIdentity.LookupInfo[];
        /**
         * Returns an array of lookup infos for the specifed user record IDs.
         * @paramLabel withPhoneNumbers
         */
        static lookupInfos(withPhoneNumbers: Swift.String[]): CloudKit.CKUserIdentity.LookupInfo[];
        /**
         * Returns an array of lookup infos for the specifed user record IDs.
         * @paramLabel with
         */
        static lookupInfos(_with: CloudKit.CKRecord.ID[]): CloudKit.CKUserIdentity.LookupInfo[];
        /**
         * The user’s email address.
         */
        emailAddress: Swift.String
        /**
         * The user’s phone number.
         */
        phoneNumber: Swift.String
        /**
         * The ID of the user record.
         */
        userRecordID: CloudKit.CKRecord.ID
    }
}