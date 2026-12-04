import * as ObjectiveC from 'ObjectiveC';
import * as Intents from 'Intents';
import * as Swift from 'Swift';

export class INSaveProfileInCarIntent extends Intents.INIntent{
    profileName: Swift.String
    constructor();
    profileLabel: Swift.String
    /**
     * @paramLabel profileNumber
     * @paramLabel profileLabel
     */
    constructor(profileNumber: Swift.Int, profileLabel: Swift.String);
    profileNumber: Swift.Int
}