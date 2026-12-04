import Charset from '../../../../java/nio/charset/Charset';
import Class from '../../../../java/lang/Class';
export default class Zip4jConfig {
    public static class: Class<Zip4jConfig>;
    public constructor(param0: Charset, param1: number, param2: boolean);
    public isUseUtf8CharsetForPasswords(): boolean;
    public getCharset(): Charset;
    public getBufferSize(): number;
}
