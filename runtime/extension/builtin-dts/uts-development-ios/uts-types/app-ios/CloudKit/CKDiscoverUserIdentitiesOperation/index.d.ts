import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as CloudKit from 'CloudKit';

/**
 * An operation that uses the provided criteria to search for discoverable iCloud users.
 */
export class CKDiscoverUserIdentitiesOperation extends CloudKit.CKOperation{
    /**
     * Creates an operation for discovering the user identities of the specified lookup infos.
     */
    constructor();
    /**
     * Creates an operation for discovering the user identities of the specified lookup infos.
     * @paramLabel userIdentityLookupInfos
     */
    constructor(userIdentityLookupInfos: CloudKit.CKUserIdentity.LookupInfo[]);
    /**
     * The lookup info for discovering user identities.
     */
    userIdentityLookupInfos: CloudKit.CKUserIdentity.LookupInfo[]
    /**
     * The closure to execute for each user identity.
     */
    userIdentityDiscoveredBlock: (param0: [CloudKit.CKUserIdentity, CloudKit.CKUserIdentity.LookupInfo])=> void
    /**
     * The closure to execute when the operation finishes.
     */
    discoverUserIdentitiesCompletionBlock: (param0: (Error))=> void
    discoverUserIdentitiesResultBlock: (param0: (Swift.Result<void, Error>))=> void
}