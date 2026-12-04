import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Intents from 'Intents';

export class INSpeakableString extends ObjectiveC.NSObject{
    /**
     * @paramLabel vocabularyIdentifier
     * @paramLabel spokenPhrase
     * @paramLabel pronunciationHint
     */
    constructor(vocabularyIdentifier: Swift.String, spokenPhrase: Swift.String, pronunciationHint: Swift.String);
    /**
     * @paramLabel identifier
     * @paramLabel spokenPhrase
     * @paramLabel pronunciationHint
     */
    constructor(identifier: Swift.String, spokenPhrase: Swift.String, pronunciationHint: Swift.String);
    /**
     * @paramLabel spokenPhrase
     */
    constructor(spokenPhrase: Swift.String);
}