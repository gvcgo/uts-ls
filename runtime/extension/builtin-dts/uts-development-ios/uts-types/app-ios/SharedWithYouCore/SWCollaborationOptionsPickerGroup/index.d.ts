import * as ObjectiveC from 'ObjectiveC';
import * as SharedWithYouCore from 'SharedWithYouCore';
import * as Swift from 'Swift';

export class SWCollaborationOptionsPickerGroup extends SharedWithYouCore.SWCollaborationOptionsGroup{
    selectedOptionIdentifier: Swift.String
    /**
     * @paramLabel identifier
     * @paramLabel options
     */
    constructor(identifier: Swift.String, options: SharedWithYouCore.SWCollaborationOption[]);
}