import * as ObjectiveC from 'ObjectiveC';
import * as SharedWithYouCore from 'SharedWithYouCore';

export class SWCollaborationCoordinator extends ObjectiveC.NSObject{
    static shared: SharedWithYouCore.SWCollaborationCoordinator
    actionHandler: SharedWithYouCore.SWCollaborationActionHandler
    constructor();
}