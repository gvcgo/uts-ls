import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Intents from 'Intents';

export class INAirportGate extends ObjectiveC.NSObject{
    /**
     * @paramLabel airport
     * @paramLabel terminal
     * @paramLabel gate
     */
    constructor(airport: Intents.INAirport, terminal: Swift.String, gate: Swift.String);
    airport: Intents.INAirport
    terminal: Swift.String
    gate: Swift.String
}