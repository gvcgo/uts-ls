import * as CoreMedia from 'CoreMedia';
import * as CoreFoundation from 'CoreFoundation';

export namespace CMFormatDescription{
    export namespace Extensions{
        export namespace Value{
            export class ColorPrimaries{
                rawValue: CoreFoundation.CFString
                /**
                 * @paramLabel rawValue
                 */
                constructor(rawValue: CoreFoundation.CFString);
                static itu_R_709_2: CoreMedia.CMFormatDescription.Extensions.Value.ColorPrimaries
                static ebu_3213: CoreMedia.CMFormatDescription.Extensions.Value.ColorPrimaries
                static smpte_C: CoreMedia.CMFormatDescription.Extensions.Value.ColorPrimaries
                static dci_P3: CoreMedia.CMFormatDescription.Extensions.Value.ColorPrimaries
                static p3_D65: CoreMedia.CMFormatDescription.Extensions.Value.ColorPrimaries
                static itu_R_2020: CoreMedia.CMFormatDescription.Extensions.Value.ColorPrimaries
                static p22: CoreMedia.CMFormatDescription.Extensions.Value.ColorPrimaries
            }
        }
    }
}