import * as Swift from 'Swift';
import * as CoreBluetooth from 'CoreBluetooth';

export namespace CBCentralManager{
    /**
     * An option set of device-specific features.
     */
    export class Feature{
        /**
         * Creates a central manager feature instance.
         * @paramLabel rawValue
         */
        constructor(rawValue: Swift.UInt);
        rawValue: Swift.UInt
        /**
         * The hardware supports extended scans and enhanced connection creation.
         */
        static extendedScanAndConnect: CoreBluetooth.CBCentralManager.Feature
    }
}