import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as SharedWithYouCore from 'SharedWithYouCore';

export class SWCollaborationShareOptions extends ObjectiveC.NSObject{
    optionsGroups: SharedWithYouCore.SWCollaborationOptionsGroup[]
    summary: Swift.String
    /**
     * @paramLabel optionsGroups
     * @paramLabel summary
     */
    constructor(optionsGroups: SharedWithYouCore.SWCollaborationOptionsGroup[], summary: Swift.String);
    /**
     * @paramLabel optionsGroups
     */
    constructor(optionsGroups: SharedWithYouCore.SWCollaborationOptionsGroup[]);
    /**
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
}