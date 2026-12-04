import * as ObjectiveC from 'ObjectiveC';
import * as CoreTelephony from 'CoreTelephony';
import * as Swift from 'Swift';

/**
 * Information about the user’s cellular service provider, such as its unique identifier and whether it allows VoIP calls on its network.
 */
export class CTCarrier extends ObjectiveC.NSObject{
    /**
     * The name of the user’s home cellular service provider.
     */
    carrierName: Swift.String
    /**
     * The mobile country code (MCC) for the user’s cellular service provider.
     */
    mobileCountryCode: Swift.String
    /**
     * The mobile network code for the user’s cellular service provider.
     */
    mobileNetworkCode: Swift.String
    /**
     * The ISO country code for the user’s cellular service provider.
     */
    isoCountryCode: Swift.String
    /**
     * Indicates if the carrier allows making VoIP calls on its network.
     */
    allowsVOIP: Swift.Bool
    constructor();
}