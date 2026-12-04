import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Intents from 'Intents';

export class INSeat extends ObjectiveC.NSObject{
    /**
     * @paramLabel seatSection
     * @paramLabel seatRow
     * @paramLabel seatNumber
     * @paramLabel seatingType
     */
    constructor(seatSection: Swift.String, seatRow: Swift.String, seatNumber: Swift.String, seatingType: Swift.String);
    seatSection: Swift.String
    seatRow: Swift.String
    seatNumber: Swift.String
    seatingType: Swift.String
}