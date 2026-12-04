export * from "./MediaPlaybackState"
export * from "./Category"
export * from "./Protocol"

import * as ObjectiveC from 'ObjectiveC';
import * as Network from 'Network';
import * as Foundation from 'Foundation';
import * as UniformTypeIdentifiers from 'UniformTypeIdentifiers';
import * as Swift from 'Swift';
import * as DeviceDiscoveryExtension from 'DeviceDiscoveryExtension';

export class DDDevice extends ObjectiveC.NSObject{
    /**
     * @paramLabel displayName
     * @paramLabel category
     * @paramLabel protocolType
     * @paramLabel identifier
     */
    constructor(displayName: Swift.String, category: DeviceDiscoveryExtension.DDDevice.Category, protocolType: UniformTypeIdentifiers.UTType, identifier: Swift.String);
    bluetoothIdentifier: Foundation.UUID
    category: DeviceDiscoveryExtension.DDDevice.Category
    displayName: Swift.String
    identifier: Swift.String
    protocol: DeviceDiscoveryExtension.DDDevice.
    protocolType: UniformTypeIdentifiers.UTType
    state: DeviceDiscoveryExtension.DDDeviceState
    url: Foundation.URL
    mediaPlaybackState: DeviceDiscoveryExtension.DDDevice.MediaPlaybackState
    mediaContentTitle: Swift.String
    mediaContentSubtitle: Swift.String
    networkEndpoint: Network.NWEndpoint
    txtRecord: Network.NWTXTRecord
}