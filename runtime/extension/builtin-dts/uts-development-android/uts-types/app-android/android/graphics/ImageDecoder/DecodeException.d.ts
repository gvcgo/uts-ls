import Class from '../../../java/lang/Class';
import IOException from '../../../java/io/IOException';
import Source from '../../../android/graphics/ImageDecoder/Source';
export default class DecodeException extends IOException {
    public static class: Class<DecodeException>;
    public static SOURCE_MALFORMED_DATA: number;
    public static SOURCE_INCOMPLETE: number;
    public static SOURCE_EXCEPTION: number;
    public constructor();
    public getError(): number;
    public getSource(): Source;
}
