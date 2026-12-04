import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Matter from 'Matter';

export class MTRManualSetupPayloadParser extends ObjectiveC.NSObject{
    /**
     * @paramLabel decimalStringRepresentation
     */
    constructor(decimalStringRepresentation: Swift.String);
    populatePayload(): Matter.MTRSetupPayload;
    constructor();
}