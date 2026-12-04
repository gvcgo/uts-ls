import RectF from '../../../android/graphics/RectF';
import FontVariationAxis from '../../../android/graphics/fonts/FontVariationAxis';
import FontStyle from '../../../android/graphics/fonts/FontStyle';
import ByteBuffer from '../../../java/nio/ByteBuffer';
import File from '../../../java/io/File';
import LocaleList from '../../../android/os/LocaleList';
import FontMetrics from '../../../android/graphics/Paint/FontMetrics';
import Object from '../../../java/lang/Object';
import Paint from '../../../android/graphics/Paint';
import Class from '../../../java/lang/Class';
export default class Font {
    public static class: Class<Font>;
    public constructor();
    public getBuffer(): ByteBuffer;
    public toString(): string;
    public equals(param0: Object): boolean;
    public getAxes(): FontVariationAxis[];
    public getGlyphBounds(param0: number, param1: Paint, param2: RectF): number;
    public getFile(): File;
    public getStyle(): FontStyle;
    public getLocaleList(): LocaleList;
    public getMetrics(param0: Paint, param1: FontMetrics): void;
    public getSourceIdentifier(): number;
    public getTtcIndex(): number;
    public hashCode(): number;
}
