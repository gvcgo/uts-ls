import KeySpec from '../../../java/security/spec/KeySpec';
import Class from '../../../java/lang/Class';
export default class EncodedKeySpec implements KeySpec {
    public static class: Class<EncodedKeySpec>;
    public constructor(param0: number[]);
    public getEncoded(): number[];
    public getFormat(): string;
}
