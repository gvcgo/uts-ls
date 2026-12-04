import * as CoreMedia from 'CoreMedia';
import * as Swift from 'Swift';

export namespace CMFormatDescription{
    export namespace Extensions{
        export namespace Value{
            export class TextDisplayFlags{
                rawValue: Swift.UInt32
                /**
                 * @paramLabel rawValue
                 */
                constructor(rawValue: Swift.UInt32);
                static scrollIn: CoreMedia.CMFormatDescription.Extensions.Value.TextDisplayFlags
                static scrollOut: CoreMedia.CMFormatDescription.Extensions.Value.TextDisplayFlags
                static scrollDirectionMask: CoreMedia.CMFormatDescription.Extensions.Value.TextDisplayFlags
                static scrollDirection_bottomToTop: CoreMedia.CMFormatDescription.Extensions.Value.TextDisplayFlags
                static scrollDirection_rightToLeft: CoreMedia.CMFormatDescription.Extensions.Value.TextDisplayFlags
                static scrollDirection_topToBottom: CoreMedia.CMFormatDescription.Extensions.Value.TextDisplayFlags
                static scrollDirection_leftToRight: CoreMedia.CMFormatDescription.Extensions.Value.TextDisplayFlags
                static continuousKaraoke: CoreMedia.CMFormatDescription.Extensions.Value.TextDisplayFlags
                static writeTextVertically: CoreMedia.CMFormatDescription.Extensions.Value.TextDisplayFlags
                static fillTextRegion: CoreMedia.CMFormatDescription.Extensions.Value.TextDisplayFlags
                static obeySubtitleFormatting: CoreMedia.CMFormatDescription.Extensions.Value.TextDisplayFlags
                static forcedSubtitlesPresent: CoreMedia.CMFormatDescription.Extensions.Value.TextDisplayFlags
                static allSubtitlesForced: CoreMedia.CMFormatDescription.Extensions.Value.TextDisplayFlags
                scrollDirection: CoreMedia.CMFormatDescription.Extensions.Value.TextDisplayFlags
            }
        }
    }
}