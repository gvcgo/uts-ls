import * as ObjectiveC from 'ObjectiveC';
import * as SharedWithYou from 'SharedWithYou';

export class SWHighlightMembershipEvent extends ObjectiveC.NSObject{
    membershipEventTrigger: SharedWithYou.SWHighlightMembershipEventTrigger
    /**
     * @paramLabel highlight
     * @paramLabel trigger
     */
    constructor(highlight: SharedWithYou.SWHighlight, trigger: SharedWithYou.SWHighlightMembershipEventTrigger);
}