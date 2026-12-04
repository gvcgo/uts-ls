import Iterator from '../../../../java/util/Iterator';
import Charset from '../../../../java/nio/charset/Charset';
import Class from '../../../../java/lang/Class';
export default class CharsetProvider {
    public static class: Class<CharsetProvider>;
    protected constructor();
    public charsets(): Iterator<any>;
    public charsetForName(param0: string): Charset;
}
