import * as DeviceDiscoveryExtension from 'DeviceDiscoveryExtension';

export interface DDDiscoveryExtension<DDDiscoveryExtension> extends AppExtension{
    /**
     * @paramLabel session
     */
    startDiscovery<DDDiscoveryExtension>(session: DeviceDiscoveryExtension.DDDiscoverySession): void;
    /**
     * @paramLabel session
     */
    stopDiscovery<DDDiscoveryExtension>(session: DeviceDiscoveryExtension.DDDiscoverySession): void;
    configuration: some
}