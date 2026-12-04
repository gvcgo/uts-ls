import * as MatterSupport from 'MatterSupport';
import * as Matter from 'Matter';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

export namespace MatterAddDeviceExtensionRequestHandler{
    export class WiFiScanResult{
        ssid: Foundation.Data
        rssi: Swift.Int8
        security: Matter.MTRNetworkCommissioningWiFiSecurity
        band: Matter.MTRNetworkCommissioningWiFiBand
        /**
         * @paramLabel ssid
         * @paramLabel rssi
         * @paramLabel security
         * @paramLabel band
         */
        constructor(ssid: Foundation.Data, rssi: Swift.Int8, security: Matter.MTRNetworkCommissioningWiFiSecurity, band: Matter.MTRNetworkCommissioningWiFiBand);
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
}