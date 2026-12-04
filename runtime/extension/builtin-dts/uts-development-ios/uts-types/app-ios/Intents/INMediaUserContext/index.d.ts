export * from "./SubscriptionStatus"

import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Intents from 'Intents';

export class INMediaUserContext extends Intents.INUserContext{
    constructor();
    subscriptionStatus: Intents.INMediaUserContext.SubscriptionStatus
    numberOfLibraryItems: Swift.Int
}