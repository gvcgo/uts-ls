export * from "./DeviceCredential"
export * from "./WiFiScanResult"
export * from "./ThreadNetworkAssociation"
export * from "./ThreadScanResult"
export * from "./WiFiNetworkAssociation"

import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as MatterSupport from 'MatterSupport';

export class MatterAddDeviceExtensionRequestHandler extends ObjectiveC.NSObject{
    /**
     * @paramLabel _
     */
    validateDeviceCredential(param1: MatterSupport.MatterAddDeviceExtensionRequestHandler.DeviceCredential): void;
    /**
     * @paramLabel from
     */
    selectWiFiNetwork(from: MatterSupport.MatterAddDeviceExtensionRequestHandler.WiFiScanResult[]): MatterSupport.MatterAddDeviceExtensionRequestHandler.WiFiNetworkAssociation;
    /**
     * @paramLabel from
     */
    selectThreadNetwork(from: MatterSupport.MatterAddDeviceExtensionRequestHandler.ThreadScanResult[]): MatterSupport.MatterAddDeviceExtensionRequestHandler.ThreadNetworkAssociation;
    /**
     * @paramLabel in
     * @paramLabel onboardingPayload
     * @paramLabel commissioningID
     */
    commissionDevice(_in: MatterSupport.MatterAddDeviceRequest.Home, onboardingPayload: Swift.String, commissioningID: Foundation.UUID): void;
    /**
     * @paramLabel in
     */
    rooms(_in: MatterSupport.MatterAddDeviceRequest.Home): MatterSupport.MatterAddDeviceRequest.Room[];
    /**
     * @paramLabel named
     * @paramLabel in
     */
    configureDevice(named: Swift.String, _in: MatterSupport.MatterAddDeviceRequest.Room): void;
    constructor();
    /**
     * @paramLabel with
     */
    beginRequest(_with: Foundation.NSExtensionContext): void;
}