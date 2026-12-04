import * as CoreMedia from 'CoreMedia';
import * as Swift from 'Swift';

export namespace CMFormatDescription{
    export namespace Extensions{
        export namespace Value{
            export class TextJustification{
                rawValue: Swift.Int8
                /**
                 * @paramLabel rawValue
                 */
                constructor(rawValue: Swift.Int8);
                static left: CoreMedia.CMFormatDescription.Extensions.Value.TextJustification
                static top: CoreMedia.CMFormatDescription.Extensions.Value.TextJustification
                static centered: CoreMedia.CMFormatDescription.Extensions.Value.TextJustification
                static bottom: CoreMedia.CMFormatDescription.Extensions.Value.TextJustification
                static right: CoreMedia.CMFormatDescription.Extensions.Value.TextJustification
            }
        }
    }
}