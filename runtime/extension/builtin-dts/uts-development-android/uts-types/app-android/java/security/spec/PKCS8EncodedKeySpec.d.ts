import EncodedKeySpec from '../../../java/security/spec/EncodedKeySpec';
import Class from '../../../java/lang/Class';
export default class PKCS8EncodedKeySpec extends EncodedKeySpec {
    public static class: Class<PKCS8EncodedKeySpec>;
    public constructor(param0: number[]);
    public getEncoded(): number[];
    public getFormat(): string;
}
