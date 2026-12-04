export * from "./EventType"

import * as ObjectiveC from 'ObjectiveC';
import * as DeviceDiscoveryExtension from 'DeviceDiscoveryExtension';

export class DDDeviceEvent extends ObjectiveC.NSObject{
    /**
     * @paramLabel eventType
     * @paramLabel device
     */
    constructor(eventType: DeviceDiscoveryExtension.DDDeviceEvent.EventType, device: DeviceDiscoveryExtension.DDDevice);
    device: DeviceDiscoveryExtension.DDDevice
    eventType: DeviceDiscoveryExtension.DDDeviceEvent.EventType
    constructor();
}