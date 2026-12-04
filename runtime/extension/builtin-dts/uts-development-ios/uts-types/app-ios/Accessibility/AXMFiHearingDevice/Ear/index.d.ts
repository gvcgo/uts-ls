import * as Swift from 'Swift';
import * as Accessibility from 'Accessibility';

export namespace AXMFiHearingDevice{
    export class Ear{
        /**
         * @paramLabel rawValue
         */
        constructor(rawValue: Swift.UInt);
        rawValue: Swift.UInt
        static left: Accessibility.AXMFiHearingDevice.Ear
        static right: Accessibility.AXMFiHearingDevice.Ear
        static both: Accessibility.AXMFiHearingDevice.Ear
    }
}