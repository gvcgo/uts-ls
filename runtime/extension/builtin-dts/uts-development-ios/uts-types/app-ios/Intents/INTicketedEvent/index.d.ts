import * as ObjectiveC from 'ObjectiveC';
import * as CoreLocation from 'CoreLocation';
import * as Swift from 'Swift';
import * as Intents from 'Intents';

export class INTicketedEvent extends ObjectiveC.NSObject{
    /**
     * @paramLabel category
     * @paramLabel name
     * @paramLabel eventDuration
     * @paramLabel location
     */
    constructor(category: Intents.INTicketedEventCategory, name: Swift.String, eventDuration: Intents.INDateComponentsRange, location: CoreLocation.CLPlacemark);
    category: Intents.INTicketedEventCategory
    name: Swift.String
    eventDuration: Intents.INDateComponentsRange
    location: CoreLocation.CLPlacemark
}