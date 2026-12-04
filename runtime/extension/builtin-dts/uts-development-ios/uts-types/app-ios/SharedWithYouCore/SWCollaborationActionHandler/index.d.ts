import * as SharedWithYouCore from 'SharedWithYouCore';

export interface SWCollaborationActionHandler<SWCollaborationActionHandler> extends NSObjectProtocol{
    /**
     * @paramLabel _
     * @paramLabel handle
     */
    collaborationCoordinator<SWCollaborationActionHandler>(param1: SharedWithYouCore.SWCollaborationCoordinator, handle: SharedWithYouCore.SWStartCollaborationAction): void;
    /**
     * @paramLabel _
     * @paramLabel handle
     */
    collaborationCoordinator<SWCollaborationActionHandler>(param1: SharedWithYouCore.SWCollaborationCoordinator, handle: SharedWithYouCore.SWUpdateCollaborationParticipantsAction): void;
}