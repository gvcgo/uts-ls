import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as SharedWithYouCore from 'SharedWithYouCore';

export class SWCollaborationMetadata extends ObjectiveC.NSObject{
    collaborationIdentifier: SharedWithYouCore.SWCollaborationIdentifier
    localIdentifier: SharedWithYouCore.SWLocalCollaborationIdentifier
    title: Swift.String
    defaultShareOptions: SharedWithYouCore.SWCollaborationShareOptions
    userSelectedShareOptions: SharedWithYouCore.SWCollaborationShareOptions
    initiatorHandle: Swift.String
    initiatorNameComponents: Foundation.PersonNameComponents
    /**
     * @paramLabel localIdentifier
     */
    constructor(localIdentifier: SharedWithYouCore.SWLocalCollaborationIdentifier);
    /**
     * @paramLabel collaborationIdentifier
     */
    constructor(collaborationIdentifier: SharedWithYouCore.SWCollaborationIdentifier);
}