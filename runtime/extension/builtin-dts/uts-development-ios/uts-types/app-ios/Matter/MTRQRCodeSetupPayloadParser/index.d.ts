import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Matter from 'Matter';

export class MTRQRCodeSetupPayloadParser extends ObjectiveC.NSObject{
    /**
     * @paramLabel base38Representation
     */
    constructor(base38Representation: Swift.String);
    populatePayload(): Matter.MTRSetupPayload;
    constructor();
}