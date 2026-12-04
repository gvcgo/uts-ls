import Key from '../../java/security/Key';
import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
import AlgorithmParameterSpec from '../../java/security/spec/AlgorithmParameterSpec';
import ByteBuffer from '../../java/nio/ByteBuffer';
export default class MacSpi {
    public static class: Class<MacSpi>;
    public constructor();
    protected engineDoFinal(): number[];
    protected engineGetMacLength(): number;
    protected engineInit(param0: Key, param1: AlgorithmParameterSpec): void;
    protected engineUpdate(param0: ByteBuffer): void;
    protected engineUpdate(param0: number): void;
    protected engineReset(): void;
    public clone(): Object;
    protected engineUpdate(param0: number[], param1: number, param2: number): void;
}
