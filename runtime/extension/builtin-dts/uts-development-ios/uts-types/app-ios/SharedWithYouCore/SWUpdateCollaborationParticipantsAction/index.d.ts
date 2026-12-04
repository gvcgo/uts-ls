import * as ObjectiveC from 'ObjectiveC';
import * as SharedWithYouCore from 'SharedWithYouCore';

export class SWUpdateCollaborationParticipantsAction extends SharedWithYouCore.SWAction{
    collaborationMetadata: SharedWithYouCore.SWCollaborationMetadata
    addedIdentities: SharedWithYouCore.SWPerson.Identity[]
    removedIdentities: SharedWithYouCore.SWPerson.Identity[]
}