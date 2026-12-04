import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as Intents from 'Intents';

export class INNote extends ObjectiveC.NSObject{
    /**
     * @paramLabel title
     * @paramLabel contents
     * @paramLabel groupName
     * @paramLabel createdDateComponents
     * @paramLabel modifiedDateComponents
     * @paramLabel identifier
     */
    constructor(title: Intents.INSpeakableString, contents: Intents.INNoteContent[], groupName: Intents.INSpeakableString, createdDateComponents: Foundation.DateComponents, modifiedDateComponents: Foundation.DateComponents, identifier: Swift.String);
    title: Intents.INSpeakableString
    contents: Intents.INNoteContent[]
    groupName: Intents.INSpeakableString
    createdDateComponents: Foundation.DateComponents
    modifiedDateComponents: Foundation.DateComponents
    identifier: Swift.String
    constructor();
}