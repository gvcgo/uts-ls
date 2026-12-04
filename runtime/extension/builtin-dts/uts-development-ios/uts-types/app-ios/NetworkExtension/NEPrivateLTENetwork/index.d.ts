import * as ObjectiveC from 'ObjectiveC';
import * as NetworkExtension from 'NetworkExtension';
import * as Swift from 'Swift';

export class NEPrivateLTENetwork extends ObjectiveC.NSObject{
    mobileCountryCode: Swift.String
    mobileNetworkCode: Swift.String
    trackingAreaCode: Swift.String
    constructor();
}