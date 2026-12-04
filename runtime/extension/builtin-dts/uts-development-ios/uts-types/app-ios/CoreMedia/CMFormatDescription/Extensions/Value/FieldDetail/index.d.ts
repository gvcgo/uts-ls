import * as CoreMedia from 'CoreMedia';
import * as CoreFoundation from 'CoreFoundation';

export namespace CMFormatDescription{
    export namespace Extensions{
        export namespace Value{
            export class FieldDetail{
                rawValue: CoreFoundation.CFString
                /**
                 * @paramLabel rawValue
                 */
                constructor(rawValue: CoreFoundation.CFString);
                static temporalTopFirst: CoreMedia.CMFormatDescription.Extensions.Value.FieldDetail
                static temporalBottomFirst: CoreMedia.CMFormatDescription.Extensions.Value.FieldDetail
                static spatialFirstLineEarly: CoreMedia.CMFormatDescription.Extensions.Value.FieldDetail
                static spatialFirstLineLate: CoreMedia.CMFormatDescription.Extensions.Value.FieldDetail
            }
        }
    }
}