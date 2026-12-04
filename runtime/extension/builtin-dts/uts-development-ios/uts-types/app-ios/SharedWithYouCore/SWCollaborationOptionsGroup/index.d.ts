import * as ObjectiveC from 'ObjectiveC';
import * as SharedWithYouCore from 'SharedWithYouCore';
import * as Swift from 'Swift';

export class SWCollaborationOptionsGroup extends ObjectiveC.NSObject{
    title: Swift.String
    identifier: Swift.String
    footer: Swift.String
    options: SharedWithYouCore.SWCollaborationOption[]
    /**
     * @paramLabel identifier
     * @paramLabel options
     */
    constructor(identifier: Swift.String, options: SharedWithYouCore.SWCollaborationOption[]);
}