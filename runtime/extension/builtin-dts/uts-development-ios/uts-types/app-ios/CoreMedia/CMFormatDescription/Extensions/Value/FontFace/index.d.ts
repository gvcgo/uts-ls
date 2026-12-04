import * as CoreMedia from 'CoreMedia';
import * as Swift from 'Swift';

export namespace CMFormatDescription{
    export namespace Extensions{
        export namespace Value{
            export class FontFace{
                rawValue: Swift.UInt8
                /**
                 * Creates a set containing the elements of the given array literal.
                 * @paramLabel rawValue
                 */
                constructor(rawValue: Swift.UInt8);
                static bold: CoreMedia.CMFormatDescription.Extensions.Value.FontFace
                static italic: CoreMedia.CMFormatDescription.Extensions.Value.FontFace
                static underline: CoreMedia.CMFormatDescription.Extensions.Value.FontFace
                static all: CoreMedia.CMFormatDescription.Extensions.Value.FontFace
            }
        }
    }
}