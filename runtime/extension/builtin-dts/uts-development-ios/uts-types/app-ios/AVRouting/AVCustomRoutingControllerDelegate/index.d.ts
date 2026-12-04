import * as Swift from 'Swift';
import * as AVRouting from 'AVRouting';

export interface AVCustomRoutingControllerDelegate<AVCustomRoutingControllerDelegate> extends NSObjectProtocol{
    /**
     * @paramLabel _
     * @paramLabel handle
     * @paramLabel completionHandler
     */
    customRoutingController<AVCustomRoutingControllerDelegate>(param1: AVRouting.AVCustomRoutingController, handle: AVRouting.AVCustomRoutingEvent, completionHandler: (param0: (Swift.Bool))=> void): void;
    /**
     * @paramLabel _
     * @paramLabel handle
     */
    customRoutingController<AVCustomRoutingControllerDelegate>(param1: AVRouting.AVCustomRoutingController, handle: AVRouting.AVCustomRoutingEvent): Swift.Bool;
    /**
     * @paramLabel _
     * @paramLabel eventDidTimeOut
     */
    customRoutingController<AVCustomRoutingControllerDelegate>(param1: AVRouting.AVCustomRoutingController, eventDidTimeOut: AVRouting.AVCustomRoutingEvent): void;
    /**
     * @paramLabel _
     * @paramLabel didSelect
     */
    customRoutingController<AVCustomRoutingControllerDelegate>(param1: AVRouting.AVCustomRoutingController, didSelect: AVRouting.AVCustomRoutingActionItem): void;
}