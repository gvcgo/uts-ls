import * as ObjectiveC from 'ObjectiveC';
import * as Intents from 'Intents';
import * as Swift from 'Swift';

export class INSendMessageIntentDonationMetadata extends Intents.INIntentDonationMetadata{
    mentionsCurrentUser: Swift.Bool
    isReplyToCurrentUser: Swift.Bool
    notifyRecipientAnyway: Swift.Bool
    recipientCount: Swift.Int
    constructor();
}