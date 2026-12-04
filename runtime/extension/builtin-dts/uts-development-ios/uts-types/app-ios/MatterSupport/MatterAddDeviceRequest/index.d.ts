export * from "./Home"
export * from "./DeviceCriteria"
export * from "./Topology"
export * from "./Room"

import * as Swift from 'Swift';
import * as Matter from 'Matter';
import * as MatterSupport from 'MatterSupport';

export class MatterAddDeviceRequest{
    topology: MatterSupport.MatterAddDeviceRequest.Topology
    setupPayload: Matter.MTRSetupPayload
    showDeviceCriteria: MatterSupport.MatterAddDeviceRequest.DeviceCriteria
    /**
     * @paramLabel topology
     * @paramLabel setupPayload
     * @paramLabel showing
     */
    constructor(topology: MatterSupport.MatterAddDeviceRequest.Topology, setupPayload: Matter.MTRSetupPayload, showing: MatterSupport.MatterAddDeviceRequest.DeviceCriteria);
    perform(): void;
    /**
     * @paramLabel into
     */
    hash(into: Swift.Hasher): void;
    hashValue: Swift.Int
    /**
     * @paramLabel from
     */
    constructor(from: Swift.Decoder);
    /**
     * @paramLabel to
     */
    encode(to: Swift.Encoder): void;
}