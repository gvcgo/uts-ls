import Class from '../../../../../java/lang/Class';
export default class PBKDF2Parameters {
    public static class: Class<PBKDF2Parameters>;
    protected salt: number[];
    protected hashCharset: string;
    protected iterationCount: number;
    protected hashAlgorithm: string;
    protected derivedKey: number[];
    public constructor(param0: string, param1: string, param2: number[], param3: number, param4: number[]);
    public constructor();
    public constructor(param0: string, param1: string, param2: number[], param3: number);
    public setHashCharset(param0: string): void;
    public getHashCharset(): string;
    public setSalt(param0: number[]): void;
    public getSalt(): number[];
    public setIterationCount(param0: number): void;
    public getHashAlgorithm(): string;
    public getIterationCount(): number;
    public setHashAlgorithm(param0: string): void;
    public getDerivedKey(): number[];
    public setDerivedKey(param0: number[]): void;
}
