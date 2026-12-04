import * as ObjectiveC from 'ObjectiveC';
import * as Intents from 'Intents';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

export class INVoiceShortcut extends ObjectiveC.NSObject{
    identifier: Foundation.UUID
    invocationPhrase: Swift.String
    shortcut: Intents.INShortcut
}