import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as MatterSupport from 'MatterSupport';

export namespace MatterAddDeviceExtensionRequestHandler{
    export class WiFiNetworkAssociation{
        static defaultSystemNetwork: MatterSupport.MatterAddDeviceExtensionRequestHandler.WiFiNetworkAssociation
        /**
         * @paramLabel ssid
         * @paramLabel credentials
         */
        static network(ssid: Foundation.Data, credentials: Foundation.Data): MatterSupport.MatterAddDeviceExtensionRequestHandler.WiFiNetworkAssociation;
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