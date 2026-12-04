import * as MatterSupport from 'MatterSupport';
import * as Swift from 'Swift';

export namespace MatterAddDeviceRequest{
    export class Room{
        displayName: Swift.String
        /**
         * @paramLabel displayName
         */
        constructor(displayName: Swift.String);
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