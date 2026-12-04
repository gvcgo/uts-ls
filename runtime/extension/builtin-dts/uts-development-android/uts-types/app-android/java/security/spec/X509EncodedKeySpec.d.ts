import EncodedKeySpec from '../../../java/security/spec/EncodedKeySpec';
import Class from '../../../java/lang/Class';
export default class X509EncodedKeySpec extends EncodedKeySpec {
    public static class: Class<X509EncodedKeySpec>;
    public constructor(param0: number[]);
    public getEncoded(): number[];
    public getFormat(): string;
}
