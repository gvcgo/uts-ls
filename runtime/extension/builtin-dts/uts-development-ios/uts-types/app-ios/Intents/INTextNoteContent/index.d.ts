import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Intents from 'Intents';

export class INTextNoteContent extends Intents.INNoteContent{
    /**
     * @paramLabel text
     */
    constructor(text: Swift.String);
    text: Swift.String
    constructor();
}