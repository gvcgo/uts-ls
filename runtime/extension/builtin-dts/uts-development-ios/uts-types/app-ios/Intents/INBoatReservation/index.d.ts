import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as Intents from 'Intents';

export class INBoatReservation extends Intents.INReservation{
    /**
     * @paramLabel itemReference
     * @paramLabel reservationNumber
     * @paramLabel bookingTime
     * @paramLabel reservationStatus
     * @paramLabel reservationHolderName
     * @paramLabel actions
     * @paramLabel url
     * @paramLabel reservedSeat
     * @paramLabel boatTrip
     */
    constructor(itemReference: Intents.INSpeakableString, reservationNumber: Swift.String, bookingTime: Foundation.Date, reservationStatus: Intents.INReservationStatus, reservationHolderName: Swift.String, actions: Intents.INReservationAction[], url: Foundation.URL, reservedSeat: Intents.INSeat, boatTrip: Intents.INBoatTrip);
    reservedSeat: Intents.INSeat
    boatTrip: Intents.INBoatTrip
}