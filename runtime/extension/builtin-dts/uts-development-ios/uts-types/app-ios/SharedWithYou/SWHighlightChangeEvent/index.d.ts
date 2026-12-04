import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as SharedWithYou from 'SharedWithYou';

export class SWHighlightChangeEvent extends ObjectiveC.NSObject{
    changeEventTrigger: SharedWithYou.SWHighlightChangeEventTrigger
    /**
     * @paramLabel highlight
     * @paramLabel trigger
     */
    constructor(highlight: SharedWithYou.SWHighlight, trigger: SharedWithYou.SWHighlightChangeEventTrigger);
    highlightURL: Foundation.URL
}