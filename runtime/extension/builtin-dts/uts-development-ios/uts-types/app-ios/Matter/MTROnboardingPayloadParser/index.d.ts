import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Matter from 'Matter';

export class MTROnboardingPayloadParser extends ObjectiveC.NSObject{
    /**
     * @paramLabel forOnboardingPayload
     */
    static setupPayload(forOnboardingPayload: Swift.String): Matter.MTRSetupPayload;
    constructor();
}