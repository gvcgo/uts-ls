import * as CoreMedia from 'CoreMedia';
import * as CoreFoundation from 'CoreFoundation';

export namespace CMFormatDescription{
    export namespace Extensions{
        export namespace Value{
            export class AlphaChannelMode{
                rawValue: CoreFoundation.CFString
                /**
                 * @paramLabel rawValue
                 */
                constructor(rawValue: CoreFoundation.CFString);
                static straightAlpha: CoreMedia.CMFormatDescription.Extensions.Value.AlphaChannelMode
                static premultipliedAlpha: CoreMedia.CMFormatDescription.Extensions.Value.AlphaChannelMode
            }
        }
    }
}