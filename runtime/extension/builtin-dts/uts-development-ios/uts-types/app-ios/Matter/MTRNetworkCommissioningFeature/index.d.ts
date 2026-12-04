import * as Swift from 'Swift';
import * as Matter from 'Matter';

export class MTRNetworkCommissioningFeature{
    /**
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.UInt32);
    rawValue: Swift.UInt32
    static wiFiNetworkInterface: Matter.MTRNetworkCommissioningFeature
    static threadNetworkInterface: Matter.MTRNetworkCommissioningFeature
    static ethernetNetworkInterface: Matter.MTRNetworkCommissioningFeature
}