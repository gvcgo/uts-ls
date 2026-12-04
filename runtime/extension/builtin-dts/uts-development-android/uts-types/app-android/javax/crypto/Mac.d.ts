import Cloneable from '../../java/lang/Cloneable';
import ByteBuffer from '../../java/nio/ByteBuffer';
import Provider from '../../java/security/Provider';
import Key from '../../java/security/Key';
import MacSpi from '../../javax/crypto/MacSpi';
import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
import AlgorithmParameterSpec from '../../java/security/spec/AlgorithmParameterSpec';
export default class Mac implements Cloneable {
    public static class: Class<Mac>;
    protected constructor(param0: MacSpi, param1: Provider, param2: string);
    public getProvider(): Provider;
    public doFinal(): number[];
    public getMacLength(): number;
    public doFinal(param0: number[], param1: number): void;
    public update(param0: number): void;
    public update(param0: number[], param1: number, param2: number): void;
    public init(param0: Key, param1: AlgorithmParameterSpec): void;
    public doFinal(param0: number[]): number[];
    public update(param0: ByteBuffer): void;
    public getAlgorithm(): string;
    public init(param0: Key): void;
    public clone(): Object;
    public update(param0: number[]): void;
    public reset(): void;
    public static getInstance(param0: string, param1: string): Mac;
    public static getInstance(param0: string): Mac;
    public static getInstance(param0: string, param1: Provider): Mac;
}
