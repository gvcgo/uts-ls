import * as CoreMedia from 'CoreMedia';
import * as CoreFoundation from 'CoreFoundation';

export namespace CMFormatDescription{
    export namespace Extensions{
        export namespace Value{
            export class TransferFunction{
                rawValue: CoreFoundation.CFString
                /**
                 * @paramLabel rawValue
                 */
                constructor(rawValue: CoreFoundation.CFString);
                static itu_R_709_2: CoreMedia.CMFormatDescription.Extensions.Value.TransferFunction
                static smpte_240M_1995: CoreMedia.CMFormatDescription.Extensions.Value.TransferFunction
                static useGamma: CoreMedia.CMFormatDescription.Extensions.Value.TransferFunction
                static itu_R_2020: CoreMedia.CMFormatDescription.Extensions.Value.TransferFunction
                static smpte_ST_428_1: CoreMedia.CMFormatDescription.Extensions.Value.TransferFunction
                static smpte_ST_2084_PQ: CoreMedia.CMFormatDescription.Extensions.Value.TransferFunction
                static itu_R_2100_HLG: CoreMedia.CMFormatDescription.Extensions.Value.TransferFunction
                static linear: CoreMedia.CMFormatDescription.Extensions.Value.TransferFunction
                static sRGB: CoreMedia.CMFormatDescription.Extensions.Value.TransferFunction
            }
        }
    }
}