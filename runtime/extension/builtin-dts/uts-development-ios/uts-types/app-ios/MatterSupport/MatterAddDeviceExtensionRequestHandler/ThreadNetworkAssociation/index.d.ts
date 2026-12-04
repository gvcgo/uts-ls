import * as Swift from 'Swift';
import * as MatterSupport from 'MatterSupport';

export namespace MatterAddDeviceExtensionRequestHandler{
    export class ThreadNetworkAssociation{
        static defaultSystemNetwork: MatterSupport.MatterAddDeviceExtensionRequestHandler.ThreadNetworkAssociation
        /**
         * @paramLabel extendedPANID
         */
        static network(extendedPANID: Swift.UInt64): MatterSupport.MatterAddDeviceExtensionRequestHandler.ThreadNetworkAssociation;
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