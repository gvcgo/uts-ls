import * as MatterSupport from 'MatterSupport';
import * as Swift from 'Swift';

export namespace MatterAddDeviceRequest{
    export class Topology{
        ecosystemName: Swift.String
        homes: MatterSupport.MatterAddDeviceRequest.Home[]
        /**
         * @paramLabel ecosystemName
         * @paramLabel homes
         */
        constructor(ecosystemName: Swift.String, homes: MatterSupport.MatterAddDeviceRequest.Home[]);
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