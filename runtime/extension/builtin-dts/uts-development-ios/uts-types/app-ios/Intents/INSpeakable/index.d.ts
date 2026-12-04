import * as Intents from 'Intents';
import * as Swift from 'Swift';

export interface INSpeakable<INSpeakable> extends NSObjectProtocol{
    spokenPhrase: Swift.String
    pronunciationHint: Swift.String
    vocabularyIdentifier: Swift.String
    alternativeSpeakableMatches: Intents.INSpeakable[]
    identifier: Swift.String
}