import PublicKey from '../../java/security/PublicKey';
import AlgorithmParameters from '../../java/security/AlgorithmParameters';
import ByteBuffer from '../../java/nio/ByteBuffer';
import SecureRandom from '../../java/security/SecureRandom';
import PrivateKey from '../../java/security/PrivateKey';
import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
import AlgorithmParameterSpec from '../../java/security/spec/AlgorithmParameterSpec';
export default class SignatureSpi {
    public static class: Class<SignatureSpi>;
    protected appRandom: SecureRandom;
    public constructor();
    protected engineInitSign(param0: PrivateKey, param1: SecureRandom): void;
    protected engineUpdate(param0: number): void;
    protected engineSign(): number[];
    protected engineUpdate(param0: number[], param1: number, param2: number): void;
    protected engineInitSign(param0: PrivateKey): void;
    protected engineGetParameters(): AlgorithmParameters;
    protected engineSign(param0: number[], param1: number, param2: number): number;
    protected engineVerify(param0: number[], param1: number, param2: number): boolean;
    protected engineUpdate(param0: ByteBuffer): void;
    protected engineSetParameter(param0: AlgorithmParameterSpec): void;
    protected engineVerify(param0: number[]): boolean;
    public clone(): Object;
    protected engineInitVerify(param0: PublicKey): void;
    protected engineSetParameter(param0: string, param1: Object): void;
    protected engineGetParameter(param0: string): Object;
}
