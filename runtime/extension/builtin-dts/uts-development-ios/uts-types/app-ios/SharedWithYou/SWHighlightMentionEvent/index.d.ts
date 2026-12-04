import * as ObjectiveC from 'ObjectiveC';
import * as SharedWithYouCore from 'SharedWithYouCore';
import * as SharedWithYou from 'SharedWithYou';
import * as Swift from 'Swift';

export class SWHighlightMentionEvent extends ObjectiveC.NSObject{
    mentionedPersonHandle: Swift.String
    /**
     * @paramLabel highlight
     * @paramLabel mentionedPersonCloudKitShareHandle
     */
    constructor(highlight: SharedWithYou.SWHighlight, mentionedPersonCloudKitShareHandle: Swift.String);
    /**
     * @paramLabel highlight
     * @paramLabel mentionedPersonIdentity
     */
    constructor(highlight: SharedWithYou.SWHighlight, mentionedPersonIdentity: SharedWithYouCore.SWPerson.Identity);
}