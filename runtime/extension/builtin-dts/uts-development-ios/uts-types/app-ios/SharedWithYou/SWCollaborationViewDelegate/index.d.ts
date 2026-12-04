import * as SharedWithYou from 'SharedWithYou';
import * as Swift from 'Swift';

export interface SWCollaborationViewDelegate<SWCollaborationViewDelegate> extends NSObjectProtocol{
    /**
     * @paramLabel _
     */
    collaborationViewShouldPresentPopover<SWCollaborationViewDelegate>(param1: SharedWithYou.SWCollaborationView): Swift.Bool;
    /**
     * @paramLabel _
     */
    collaborationViewWillPresentPopover<SWCollaborationViewDelegate>(param1: SharedWithYou.SWCollaborationView): void;
    /**
     * @paramLabel _
     */
    collaborationViewDidDismissPopover<SWCollaborationViewDelegate>(param1: SharedWithYou.SWCollaborationView): void;
}