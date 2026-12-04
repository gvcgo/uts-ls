import * as ObjectiveC from 'ObjectiveC';
import * as NetworkExtension from 'NetworkExtension';
import * as Swift from 'Swift';

/**
 * Settings for configuring Hotspot 2.0 Wi-Fi networks.
 */
export class NEHotspotHS20Settings extends ObjectiveC.NSObject{
    /**
     * The domain name of a Hotspot 2.0 Wi-Fi Network. 
     */
    domainName: Swift.String
    /**
     * A Boolean value indicating whether or not roaming is enabled on a Hotspot 2.0 Wi-Fi network.
     */
    isRoamingEnabled: Swift.Bool
    /**
     * An array of Roaming Consortium Organization (RCO) identifiers used for Wi-Fi Hotspot 2.0 negotiation.
     */
    roamingConsortiumOIs: Swift.String[]
    /**
     * An array of Network Access Identifier (NAI) realm name strings used for Wi-Fi Hotspot 2.0 negotiation.
     */
    naiRealmNames: Swift.String[]
    /**
     * An array of Mobile Country Code (MCC) and Mobile Network Code  (MNC) pairs used for Wi-Fi Hotspot 2.0 negotiation.
     */
    mccAndMNCs: Swift.String[]
    /**
     * Creates a new hotspot configuration of a legacy Hotspot or HS 2.0 Wi-Fi network. with optional roaming enabled.
     * @paramLabel domainName
     * @paramLabel roamingEnabled
     */
    constructor(domainName: Swift.String, roamingEnabled: Swift.Bool);
    /**
     * Creates a new hotspot configuration of a legacy Hotspot or HS 2.0 Wi-Fi network. with optional roaming enabled.
     */
    constructor();
}