import * as CoreMedia from 'CoreMedia';
import * as CoreFoundation from 'CoreFoundation';

export namespace CMFormatDescription{
    export namespace Extensions{
        export namespace Value{
            export class YCbCrMatrix{
                rawValue: CoreFoundation.CFString
                /**
                 * @paramLabel rawValue
                 */
                constructor(rawValue: CoreFoundation.CFString);
                static itu_R_709_2: CoreMedia.CMFormatDescription.Extensions.Value.YCbCrMatrix
                static itu_R_601_4: CoreMedia.CMFormatDescription.Extensions.Value.YCbCrMatrix
                static smpted_240M_1995: CoreMedia.CMFormatDescription.Extensions.Value.YCbCrMatrix
                static itu_R_2020: CoreMedia.CMFormatDescription.Extensions.Value.YCbCrMatrix
            }
        }
    }
}