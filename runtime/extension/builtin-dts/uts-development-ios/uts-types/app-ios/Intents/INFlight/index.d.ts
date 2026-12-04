import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Intents from 'Intents';

export class INFlight extends ObjectiveC.NSObject{
    /**
     * @paramLabel airline
     * @paramLabel flightNumber
     * @paramLabel boardingTime
     * @paramLabel flightDuration
     * @paramLabel departureAirportGate
     * @paramLabel arrivalAirportGate
     */
    constructor(airline: Intents.INAirline, flightNumber: Swift.String, boardingTime: Intents.INDateComponentsRange, flightDuration: Intents.INDateComponentsRange, departureAirportGate: Intents.INAirportGate, arrivalAirportGate: Intents.INAirportGate);
    airline: Intents.INAirline
    flightNumber: Swift.String
    boardingTime: Intents.INDateComponentsRange
    flightDuration: Intents.INDateComponentsRange
    departureAirportGate: Intents.INAirportGate
    arrivalAirportGate: Intents.INAirportGate
}