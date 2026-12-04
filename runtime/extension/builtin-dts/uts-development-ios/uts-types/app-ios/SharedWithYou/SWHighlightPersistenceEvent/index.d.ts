import * as ObjectiveC from 'ObjectiveC';
import * as SharedWithYou from 'SharedWithYou';

export class SWHighlightPersistenceEvent extends ObjectiveC.NSObject{
    persistenceEventTrigger: SharedWithYou.SWHighlightPersistenceEventTrigger
    /**
     * @paramLabel highlight
     * @paramLabel trigger
     */
    constructor(highlight: SharedWithYou.SWHighlight, trigger: SharedWithYou.SWHighlightPersistenceEventTrigger);
}