import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Intents from 'Intents';

export class INRentalCar extends ObjectiveC.NSObject{
    /**
     * @paramLabel rentalCompanyName
     * @paramLabel type
     * @paramLabel make
     * @paramLabel model
     * @paramLabel rentalCarDescription
     */
    constructor(rentalCompanyName: Swift.String, type: Swift.String, make: Swift.String, model: Swift.String, rentalCarDescription: Swift.String);
    rentalCompanyName: Swift.String
    type: Swift.String
    make: Swift.String
    model: Swift.String
    rentalCarDescription: Swift.String
}