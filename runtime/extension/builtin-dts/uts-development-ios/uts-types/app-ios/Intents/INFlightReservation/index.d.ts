import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as Intents from 'Intents';

export class INFlightReservation extends Intents.INReservation{
    /**
     * @paramLabel itemReference
     * @paramLabel reservationNumber
     * @paramLabel bookingTime
     * @paramLabel reservationStatus
     * @paramLabel reservationHolderName
     * @paramLabel actions
     * @paramLabel url
     * @paramLabel reservedSeat
     * @paramLabel flight
     */
    constructor(itemReference: Intents.INSpeakableString, reservationNumber: Swift.String, bookingTime: Foundation.Date, reservationStatus: Intents.INReservationStatus, reservationHolderName: Swift.String, actions: Intents.INReservationAction[], url: Foundation.URL, reservedSeat: Intents.INSeat, flight: Intents.INFlight);
    /**
     * @paramLabel itemReference
     * @paramLabel reservationNumber
     * @paramLabel bookingTime
     * @paramLabel reservationStatus
     * @paramLabel reservationHolderName
     * @paramLabel actions
     * @paramLabel reservedSeat
     * @paramLabel flight
     */
    constructor(itemReference: Intents.INSpeakableString, reservationNumber: Swift.String, bookingTime: Foundation.Date, reservationStatus: Intents.INReservationStatus, reservationHolderName: Swift.String, actions: Intents.INReservationAction[], reservedSeat: Intents.INSeat, flight: Intents.INFlight);
    reservedSeat: Intents.INSeat
    flight: Intents.INFlight
}