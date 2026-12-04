import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as AVRouting from 'AVRouting';

export class AVCustomRoutingController extends ObjectiveC.NSObject{
    delegate: AVRouting.AVCustomRoutingControllerDelegate
    authorizedRoutes: AVRouting.AVCustomDeviceRoute[]
    knownRouteIPs: AVRouting.AVCustomRoutingPartialIP[]
    customActionItems: AVRouting.AVCustomRoutingActionItem[]
    /**
     * @paramLabel for
     */
    invalidateAuthorization(_for: AVRouting.AVCustomDeviceRoute): void;
    /**
     * @paramLabel _
     * @paramLabel for
     */
    setActive(param1: Swift.Bool, _for: AVRouting.AVCustomDeviceRoute): void;
    /**
     * @paramLabel _
     */
    isRouteActive(param1: AVRouting.AVCustomDeviceRoute): Swift.Bool;
    constructor();
    static authorizedRoutesDidChange: Foundation.NSNotification.Name
}