import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as SharedWithYouCore from 'SharedWithYouCore';

export class SWStartCollaborationAction extends SharedWithYouCore.SWAction{
    collaborationMetadata: SharedWithYouCore.SWCollaborationMetadata
    /**
     * @paramLabel using
     * @paramLabel collaborationIdentifier
     */
    fulfill(using: Foundation.URL, collaborationIdentifier: SharedWithYouCore.SWCollaborationIdentifier): void;
}