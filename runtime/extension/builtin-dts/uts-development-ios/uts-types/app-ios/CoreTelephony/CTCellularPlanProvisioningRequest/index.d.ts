import * as ObjectiveC from 'ObjectiveC';
import * as CoreTelephony from 'CoreTelephony';
import * as Swift from 'Swift';

/**
 * A request specifying an eSIM to download and install.
 */
export class CTCellularPlanProvisioningRequest extends ObjectiveC.NSObject{
    /**
     * The address of the carrier network’s eSIM server.
     */
    address: Swift.String
    /**
     * The provisioning request’s matching identifier (MatchingID).
     */
    matchingID: Swift.String
    /**
     * The provisioning request’s Object Identifier (OID).
     */
    oid: Swift.String
    /**
     * The provisioning request’s confirmation code, provided by the network operator when initiating an eSIM download.
     */
    confirmationCode: Swift.String
    /**
     * The provisioning request’s Integrated Circuit Card Identifier (ICCID).
     */
    iccid: Swift.String
    /**
     * The provisioning request’s eUICC identifier (EID).
     */
    eid: Swift.String
    constructor();
}