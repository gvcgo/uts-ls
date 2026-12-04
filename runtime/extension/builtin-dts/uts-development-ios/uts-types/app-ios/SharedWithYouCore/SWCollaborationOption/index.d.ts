import * as ObjectiveC from 'ObjectiveC';
import * as SharedWithYouCore from 'SharedWithYouCore';
import * as Swift from 'Swift';

export class SWCollaborationOption extends ObjectiveC.NSObject{
    title: Swift.String
    identifier: Swift.String
    subtitle: Swift.String
    isSelected: Swift.Bool
    requiredOptionsIdentifiers: Swift.String[]
    /**
     * @paramLabel title
     * @paramLabel identifier
     */
    constructor(title: Swift.String, identifier: Swift.String);
    /**
     * @paramLabel title
     * @paramLabel identifier
     * @paramLabel subtitle
     * @paramLabel selected
     * @paramLabel requiredOptionsIdentifiers
     */
    constructor(title: Swift.String, identifier: Swift.String, subtitle: Swift.String, selected: Swift.Bool, requiredOptionsIdentifiers: Swift.String[]);
}