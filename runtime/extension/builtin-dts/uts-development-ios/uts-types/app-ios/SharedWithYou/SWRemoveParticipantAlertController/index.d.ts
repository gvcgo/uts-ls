import * as ObjectiveC from 'ObjectiveC';
import * as UIKit from 'UIKit';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as SharedWithYouCore from 'SharedWithYouCore';
import * as SharedWithYou from 'SharedWithYou';

export class SWRemoveParticipantAlertController extends UIKit.UIViewController{
    /**
     * @paramLabel participant
     * @paramLabel highlight
     */
    constructor(participant: SharedWithYouCore.SWPerson, highlight: SharedWithYou.SWCollaborationHighlight);
    /**
     * @paramLabel nibName
     * @paramLabel bundle
     */
    constructor(nibName: Swift.String, bundle: Foundation.Bundle);
    /**
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
}