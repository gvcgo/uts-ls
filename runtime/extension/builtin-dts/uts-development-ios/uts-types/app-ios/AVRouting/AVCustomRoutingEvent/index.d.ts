import * as ObjectiveC from 'ObjectiveC';
import * as AVRouting from 'AVRouting';

export class AVCustomRoutingEvent extends ObjectiveC.NSObject{
    reason: AVRouting.AVCustomRoutingEventReason
    route: AVRouting.AVCustomDeviceRoute
    constructor();
}