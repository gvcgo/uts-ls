import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as Intents from 'Intents';

export class INTaskList extends ObjectiveC.NSObject{
    /**
     * @paramLabel title
     * @paramLabel tasks
     * @paramLabel groupName
     * @paramLabel createdDateComponents
     * @paramLabel modifiedDateComponents
     * @paramLabel identifier
     */
    constructor(title: Intents.INSpeakableString, tasks: Intents.INTask[], groupName: Intents.INSpeakableString, createdDateComponents: Foundation.DateComponents, modifiedDateComponents: Foundation.DateComponents, identifier: Swift.String);
    title: Intents.INSpeakableString
    tasks: Intents.INTask[]
    groupName: Intents.INSpeakableString
    createdDateComponents: Foundation.DateComponents
    modifiedDateComponents: Foundation.DateComponents
    identifier: Swift.String
    constructor();
}