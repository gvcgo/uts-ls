import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as CloudKit from 'CloudKit';

/**
 * An operation that converts user identities into share participants.
 */
export class CKFetchShareParticipantsOperation extends CloudKit.CKOperation{
    /**
     * Creates an operation for generating share participants from the specified user data.
     */
    constructor();
    /**
     * Creates an operation for generating share participants from the specified user data.
     * @paramLabel userIdentityLookupInfos
     */
    constructor(userIdentityLookupInfos: CloudKit.CKUserIdentity.LookupInfo[]);
    /**
     * The user data for the participants.
     */
    userIdentityLookupInfos: CloudKit.CKUserIdentity.LookupInfo[]
    /**
     * The closure to execute as the operation generates individual participants.
     */
    shareParticipantFetchedBlock: (param0: (CloudKit.CKShare.Participant))=> void
    /**
     * The closure to execute when the operation finishes.
     */
    fetchShareParticipantsCompletionBlock: (param0: (Error))=> void
    perShareParticipantResultBlock: (param0: [CloudKit.CKUserIdentity.LookupInfo, Swift.Result<CloudKit.CKShare.Participant, Error>])=> void
    fetchShareParticipantsResultBlock: (param0: (Swift.Result<void, Error>))=> void
}