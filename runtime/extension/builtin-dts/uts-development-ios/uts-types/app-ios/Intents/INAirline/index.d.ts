import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Intents from 'Intents';

export class INAirline extends ObjectiveC.NSObject{
    /**
     * @paramLabel name
     * @paramLabel iataCode
     * @paramLabel icaoCode
     */
    constructor(name: Swift.String, iataCode: Swift.String, icaoCode: Swift.String);
    name: Swift.String
    iataCode: Swift.String
    icaoCode: Swift.String
}