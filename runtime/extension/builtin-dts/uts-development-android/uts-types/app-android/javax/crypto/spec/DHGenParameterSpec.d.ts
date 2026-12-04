import Class from '../../../java/lang/Class';
import AlgorithmParameterSpec from '../../../java/security/spec/AlgorithmParameterSpec';
export default class DHGenParameterSpec implements AlgorithmParameterSpec {
    public static class: Class<DHGenParameterSpec>;
    public constructor(param0: number, param1: number);
    public getPrimeSize(): number;
    public getExponentSize(): number;
}
