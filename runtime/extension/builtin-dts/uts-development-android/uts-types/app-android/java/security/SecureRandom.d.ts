import Class from '../../java/lang/Class';
import Random from '../../java/util/Random';
import SecureRandomSpi from '../../java/security/SecureRandomSpi';
import Provider from '../../java/security/Provider';
export default class SecureRandom extends Random {
    public static class: Class<SecureRandom>;
    public constructor(param0: number[]);
    public constructor();
    protected constructor(param0: SecureRandomSpi, param1: Provider);
    public getProvider(): Provider;
    public generateSeed(param0: number): number[];
    public nextBytes(param0: number[]): void;
    public getAlgorithm(): string;
    public setSeed(param0: number[]): void;
    protected next(param0: number): number;
    public setSeed(param0: number): void;
    public static getInstance(param0: string): SecureRandom;
    public static getInstanceStrong(): SecureRandom;
    public static getInstance(param0: string, param1: Provider): SecureRandom;
    public static getSeed(param0: number): number[];
    public static getInstance(param0: string, param1: string): SecureRandom;
}
