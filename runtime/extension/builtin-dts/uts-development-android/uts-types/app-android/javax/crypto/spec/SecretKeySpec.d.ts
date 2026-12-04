import KeySpec from '../../../java/security/spec/KeySpec';
import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
import SecretKey from '../../../javax/crypto/SecretKey';
export default class SecretKeySpec implements KeySpec, SecretKey {
    public static class: Class<SecretKeySpec>;
    public constructor(param0: number[], param1: number, param2: number, param3: string);
    public constructor(param0: number[], param1: string);
    public getEncoded(): number[];
    public equals(param0: Object): boolean;
    public getFormat(): string;
    public getAlgorithm(): string;
    public hashCode(): number;
}
