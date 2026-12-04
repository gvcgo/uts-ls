import * as CoreMedia from 'CoreMedia';
import * as CoreFoundation from 'CoreFoundation';

export namespace CMFormatDescription{
    export namespace Extensions{
        export namespace Value{
            export class ChromaLocation{
                rawValue: CoreFoundation.CFString
                /**
                 * @paramLabel rawValue
                 */
                constructor(rawValue: CoreFoundation.CFString);
                static left: CoreMedia.CMFormatDescription.Extensions.Value.ChromaLocation
                static center: CoreMedia.CMFormatDescription.Extensions.Value.ChromaLocation
                static topLeft: CoreMedia.CMFormatDescription.Extensions.Value.ChromaLocation
                static top: CoreMedia.CMFormatDescription.Extensions.Value.ChromaLocation
                static bottomLeft: CoreMedia.CMFormatDescription.Extensions.Value.ChromaLocation
                static bottom: CoreMedia.CMFormatDescription.Extensions.Value.ChromaLocation
                static dv420: CoreMedia.CMFormatDescription.Extensions.Value.ChromaLocation
            }
        }
    }
}