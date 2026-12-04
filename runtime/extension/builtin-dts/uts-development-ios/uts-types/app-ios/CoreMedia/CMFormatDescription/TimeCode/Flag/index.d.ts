import * as CoreMedia from 'CoreMedia';
import * as Swift from 'Swift';

export namespace CMFormatDescription{
    export namespace TimeCode{
        export class Flag{
            rawValue: Swift.UInt32
            /**
             * Creates a set containing the elements of the given array literal.
             * @paramLabel rawValue
             */
            constructor(rawValue: Swift.UInt32);
            static dropFrame: CoreMedia.CMFormatDescription.TimeCode.Flag
            static twentyFourHourMax: CoreMedia.CMFormatDescription.TimeCode.Flag
            static negTimesOK: CoreMedia.CMFormatDescription.TimeCode.Flag
        }
    }
}