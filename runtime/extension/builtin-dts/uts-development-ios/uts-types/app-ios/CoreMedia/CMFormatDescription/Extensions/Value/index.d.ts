export * from "./TextJustification"
export * from "./TextDisplayFlags"
export * from "./FontFace"
export * from "./AlphaChannelMode"
export * from "./Vendor"
export * from "./MPEG2VideoProfile"
export * from "./ChromaLocation"
export * from "./YCbCrMatrix"
export * from "./TransferFunction"
export * from "./ColorPrimaries"
export * from "./FieldDetail"

import * as CoreGraphics from 'CoreGraphics';
import * as CoreFoundation from 'CoreFoundation';
import * as Swift from 'Swift';
import * as CoreMedia from 'CoreMedia';

export namespace CMFormatDescription{
    export namespace Extensions{
        export class Value{
            propertyListRepresentation: AnyObject
            /**
             * @paramLabel _
             */
            constructor(param1: AnyObject);
            /**
             * @paramLabel _
             */
            static number<T>(param1: T): CoreMedia.CMFormatDescription.Extensions.Value;
            /**
             * @paramLabel _
             */
            static string(param1: Swift.String): CoreMedia.CMFormatDescription.Extensions.Value;
            /**
             * @paramLabel _
             */
            static string(param1: CoreFoundation.CFString): CoreMedia.CMFormatDescription.Extensions.Value;
            /**
             * @paramLabel _
             */
            static data(param1: CoreFoundation.CFData): CoreMedia.CMFormatDescription.Extensions.Value;
            /**
             * @paramLabel width
             * @paramLabel height
             * @paramLabel horizontalOffet
             * @paramLabel verticalOffset
             */
            static cleanAperture<Width, Height, Horizontal, Vertical>(width: Width, height: Height, horizontalOffet: Horizontal, verticalOffset: Vertical): CoreMedia.CMFormatDescription.Extensions.Value;
            /**
             * @paramLabel width
             * @paramLabel height
             * @paramLabel horizontalOffet
             * @paramLabel verticalOffset
             */
            static cleanAperture(width: [Swift.Int, Swift.Int], height: [Swift.Int, Swift.Int], horizontalOffet: [Swift.Int, Swift.Int], verticalOffset: [Swift.Int, Swift.Int]): CoreMedia.CMFormatDescription.Extensions.Value;
            /**
             * @paramLabel _
             */
            static fieldDetail(param1: CoreMedia.CMFormatDescription.Extensions.Value.FieldDetail): CoreMedia.CMFormatDescription.Extensions.Value;
            /**
             * @paramLabel horizontalSpacing
             * @paramLabel verticalSpacing
             */
            static pixelAspectRatio<Horizontal, Vertical>(horizontalSpacing: Horizontal, verticalSpacing: Vertical): CoreMedia.CMFormatDescription.Extensions.Value;
            /**
             * @paramLabel _
             */
            static colorPrimaries(param1: CoreMedia.CMFormatDescription.Extensions.Value.ColorPrimaries): CoreMedia.CMFormatDescription.Extensions.Value;
            /**
             * @paramLabel _
             */
            static transferFunction(param1: CoreMedia.CMFormatDescription.Extensions.Value.TransferFunction): CoreMedia.CMFormatDescription.Extensions.Value;
            /**
             * @paramLabel _
             */
            static yCbCrMatrix(param1: CoreMedia.CMFormatDescription.Extensions.Value.YCbCrMatrix): CoreMedia.CMFormatDescription.Extensions.Value;
            /**
             * @paramLabel _
             */
            static chromaLocation(param1: CoreMedia.CMFormatDescription.Extensions.Value.ChromaLocation): CoreMedia.CMFormatDescription.Extensions.Value;
            /**
             * @paramLabel _
             */
            static mpeg2VideoProfile(param1: CoreMedia.CMFormatDescription.Extensions.Value.MPEG2VideoProfile): CoreMedia.CMFormatDescription.Extensions.Value;
            /**
             * @paramLabel _
             */
            static vendor(param1: CoreMedia.CMFormatDescription.Extensions.Value.Vendor): CoreMedia.CMFormatDescription.Extensions.Value;
            /**
             * @paramLabel _
             */
            static vendor(param1: Swift.String): CoreMedia.CMFormatDescription.Extensions.Value;
            /**
             * @paramLabel _
             */
            static alphaChannelMode(param1: CoreMedia.CMFormatDescription.Extensions.Value.AlphaChannelMode): CoreMedia.CMFormatDescription.Extensions.Value;
            /**
             * @paramLabel red
             * @paramLabel green
             * @paramLabel blue
             * @paramLabel alpha
             */
            static qtTextColor(red: CoreGraphics.CGFloat, green: CoreGraphics.CGFloat, blue: CoreGraphics.CGFloat, alpha: CoreGraphics.CGFloat): CoreMedia.CMFormatDescription.Extensions.Value;
            /**
             * @paramLabel red
             * @paramLabel green
             * @paramLabel blue
             * @paramLabel alpha
             */
            static mobile3GPPTextColor(red: CoreGraphics.CGFloat, green: CoreGraphics.CGFloat, blue: CoreGraphics.CGFloat, alpha: CoreGraphics.CGFloat): CoreMedia.CMFormatDescription.Extensions.Value;
            /**
             * @paramLabel _
             */
            static fontTable(param1: ): CoreMedia.CMFormatDescription.Extensions.Value;
            /**
             * @paramLabel startChar
             * @paramLabel height
             * @paramLabel ascent
             * @paramLabel localFontID
             * @paramLabel fontFace
             * @paramLabel fontSize
             * @paramLabel foregroundColor
             * @paramLabel defaultFontName
             */
            static qtTextDefaultStyle(startChar: Swift.Int, height: Swift.Int, ascent: Swift.Int, localFontID: Swift.Int, fontFace: CoreMedia.CMFormatDescription.Extensions.Value.FontFace, fontSize: Swift.Int, foregroundColor: CoreMedia.CMFormatDescription.Extensions.Value, defaultFontName: Swift.String): CoreMedia.CMFormatDescription.Extensions.Value;
            /**
             * @paramLabel startChar
             * @paramLabel endChar
             * @paramLabel localFontID
             * @paramLabel fontFace
             * @paramLabel fontSize
             * @paramLabel foregroundColor
             */
            static mobile3GPPTextDefaultStyle(startChar: Swift.Int, endChar: Swift.Int, localFontID: Swift.Int, fontFace: CoreMedia.CMFormatDescription.Extensions.Value.FontFace, fontSize: Swift.Int, foregroundColor: CoreMedia.CMFormatDescription.Extensions.Value): CoreMedia.CMFormatDescription.Extensions.Value;
            /**
             * @paramLabel top
             * @paramLabel left
             * @paramLabel bottom
             * @paramLabel right
             */
            static textRect(top: Swift.Int, left: Swift.Int, bottom: Swift.Int, right: Swift.Int): CoreMedia.CMFormatDescription.Extensions.Value;
            /**
             * @paramLabel _
             */
            static textDisplayFlags(param1: Swift.Set<CoreMedia.CMFormatDescription.Extensions.Value.TextDisplayFlags>): CoreMedia.CMFormatDescription.Extensions.Value;
            /**
             * @paramLabel _
             */
            static textJustification(param1: CoreMedia.CMFormatDescription.Extensions.Value.TextJustification): CoreMedia.CMFormatDescription.Extensions.Value;
            /**
             * @paramLabel value
             * @paramLabel langCode
             */
            static sourceReferenceName(value: Swift.String, langCode: Swift.Int): CoreMedia.CMFormatDescription.Extensions.Value;
            /**
             * @paramLabel into
             */
            hash(into: Swift.Hasher): void;
            hashValue: Swift.Int
        }
    }
}