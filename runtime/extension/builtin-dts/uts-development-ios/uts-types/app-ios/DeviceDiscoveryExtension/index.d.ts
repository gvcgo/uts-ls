export * from "./DDDiscoveryExtensionConfiguration"
export * from "./DDDiscoveryExtension"
export * from "./DDDiscoveryExtensionConfigurationProtocol"
export * from "./DDError"
export * from "./DDDiscoverySession"
export * from "./DDDeviceState"
export * from "./DDDeviceProtocolString"
export * from "./DDDeviceEvent"
export * from "./DDDevice"

import * as DeviceDiscoveryExtension from 'DeviceDiscoveryExtension';
import * as Swift from 'Swift';

/**
 * @paramLabel _
 */
export function DDDeviceCategoryToString(param1: DeviceDiscoveryExtension.DDDevice.Category): Swift.String;
/**
 * @paramLabel _
 */
export function DDDeviceMediaPlaybackStateToString(param1: DeviceDiscoveryExtension.DDDevice.MediaPlaybackState): Swift.String;
/**
 * @paramLabel _
 */
export function DDDeviceProtocolToString(param1: DeviceDiscoveryExtension.DDDevice.): Swift.String;
/**
 * @paramLabel _
 */
export function DDDeviceStateToString(param1: DeviceDiscoveryExtension.DDDeviceState): Swift.String;
export var DDErrorDomain: Swift.String
/**
 * @paramLabel _
 */
export function DDEventTypeToString(param1: DeviceDiscoveryExtension.DDDeviceEvent.EventType): Swift.String;