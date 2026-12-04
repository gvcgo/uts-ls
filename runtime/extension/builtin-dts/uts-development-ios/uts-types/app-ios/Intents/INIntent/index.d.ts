import * as ObjectiveC from 'ObjectiveC';
import * as Intents from 'Intents';
import * as Swift from 'Swift';

export class INIntent extends ObjectiveC.NSObject{
    identifier: Swift.String
    intentDescription: Swift.String
    suggestedInvocationPhrase: Swift.String
    shortcutAvailability: Intents.INShortcutAvailabilityOptions
    donationMetadata: Intents.INIntentDonationMetadata
    keyImage(): Intents.INImage;
    constructor();
}