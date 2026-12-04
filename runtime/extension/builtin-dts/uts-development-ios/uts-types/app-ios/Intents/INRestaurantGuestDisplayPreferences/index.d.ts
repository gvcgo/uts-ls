import * as ObjectiveC from 'ObjectiveC';
import * as Intents from 'Intents';
import * as Swift from 'Swift';

export class INRestaurantGuestDisplayPreferences extends ObjectiveC.NSObject{
    nameFieldFirstNameOptional: Swift.Bool
    nameFieldLastNameOptional: Swift.Bool
    nameFieldShouldBeDisplayed: Swift.Bool
    emailAddressFieldShouldBeDisplayed: Swift.Bool
    phoneNumberFieldShouldBeDisplayed: Swift.Bool
    nameEditable: Swift.Bool
    emailAddressEditable: Swift.Bool
    phoneNumberEditable: Swift.Bool
    constructor();
}