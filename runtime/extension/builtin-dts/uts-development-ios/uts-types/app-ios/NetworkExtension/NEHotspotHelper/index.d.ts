import * as ObjectiveC from 'ObjectiveC';
import * as NetworkExtension from 'NetworkExtension';
import * as Dispatch from 'Dispatch';
import * as Swift from 'Swift';

/**
 * A class to register a hotspot helper.
 */
export class NEHotspotHelper extends ObjectiveC.NSObject{
    /**
     * Register the application as a Hotspot Helper.
     * @paramLabel options
     * @paramLabel queue
     * @paramLabel handler
     */
    static register(options: , queue: Dispatch.DispatchQueue, handler: (param0: (NetworkExtension.NEHotspotHelperCommand))=> void): Swift.Bool;
    /**
     * Terminate the authentication session for a Hotspot network.
     * @paramLabel _
     */
    static logoff(param1: NetworkExtension.NEHotspotNetwork): Swift.Bool;
    /**
     * Return the list of network interfaces managed by the Hotspot Helper infrastructure.
     */
    static supportedNetworkInterfaces(): any[];
    constructor();
}