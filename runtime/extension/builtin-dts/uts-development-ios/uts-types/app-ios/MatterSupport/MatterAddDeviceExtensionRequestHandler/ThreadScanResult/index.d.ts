import * as MatterSupport from 'MatterSupport';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';

export namespace MatterAddDeviceExtensionRequestHandler{
    export class ThreadScanResult{
        networkName: Swift.String
        panID: Swift.UInt16
        extendedPANID: Swift.UInt64
        channel: Swift.UInt16
        extendedAddress: Foundation.Data
        rssi: Swift.Int8
        version: Swift.UInt8
        linkQualityIndicator: Swift.UInt8
        /**
         * @paramLabel networkName
         * @paramLabel panID
         * @paramLabel extendedPANID
         * @paramLabel channel
         * @paramLabel extendedAddress
         * @paramLabel rssi
         * @paramLabel version
         * @paramLabel linkQualityIndicator
         */
        constructor(networkName: Swift.String, panID: Swift.UInt16, extendedPANID: Swift.UInt64, channel: Swift.UInt16, extendedAddress: Foundation.Data, rssi: Swift.Int8, version: Swift.UInt8, linkQualityIndicator: Swift.UInt8);
        /**
         * @paramLabel into
         */
        hash(into: Swift.Hasher): void;
        hashValue: Swift.Int
        /**
         * @paramLabel to
         */
        encode(to: Swift.Encoder): void;
        /**
         * @paramLabel from
         */
        constructor(from: Swift.Decoder);
    }
}