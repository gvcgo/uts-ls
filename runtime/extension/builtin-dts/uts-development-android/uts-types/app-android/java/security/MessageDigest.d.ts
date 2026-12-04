import MessageDigestSpi from '../../java/security/MessageDigestSpi';
import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
import ByteBuffer from '../../java/nio/ByteBuffer';
import Provider from '../../java/security/Provider';
export default class MessageDigest extends MessageDigestSpi {
    public static class: Class<MessageDigest>;
    protected constructor(param0: string);
    public getProvider(): Provider;
    public digest(param0: number[]): number[];
    public toString(): string;
    public update(param0: number): void;
    public getDigestLength(): number;
    public update(param0: number[], param1: number, param2: number): void;
    public update(param0: ByteBuffer): void;
    public getAlgorithm(): string;
    public digest(): number[];
    public digest(param0: number[], param1: number, param2: number): number;
    public clone(): Object;
    public update(param0: number[]): void;
    public reset(): void;
    public static getInstance(param0: string, param1: Provider): MessageDigest;
    public static getInstance(param0: string, param1: string): MessageDigest;
    public static isEqual(param0: number[], param1: number[]): boolean;
    public static getInstance(param0: string): MessageDigest;
}
