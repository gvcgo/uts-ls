import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as Intents from 'Intents';

export class INReservation extends ObjectiveC.NSObject{
    itemReference: Intents.INSpeakableString
    reservationNumber: Swift.String
    bookingTime: Foundation.Date
    reservationStatus: Intents.INReservationStatus
    reservationHolderName: Swift.String
    actions: Intents.INReservationAction[]
    url: Foundation.URL
}