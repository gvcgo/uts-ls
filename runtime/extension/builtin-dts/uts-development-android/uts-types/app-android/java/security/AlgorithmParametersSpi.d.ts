import Class from '../../java/lang/Class';
import AlgorithmParameterSpec from '../../java/security/spec/AlgorithmParameterSpec';
export default class AlgorithmParametersSpi {
    public static class: Class<AlgorithmParametersSpi>;
    public constructor();
    protected engineInit(param0: number[], param1: string): void;
    protected engineGetEncoded(): number[];
    protected engineInit(param0: AlgorithmParameterSpec): void;
    protected engineInit(param0: number[]): void;
    protected engineGetParameterSpec<T>(param0: Class<any>): AlgorithmParameterSpec;
    protected engineGetEncoded(param0: string): number[];
    protected engineToString(): string;
}
