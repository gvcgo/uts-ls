import KeySpec from '../../../java/security/spec/KeySpec';
import Class from '../../../java/lang/Class';
export default class PBEKeySpec implements KeySpec {
    public static class: Class<PBEKeySpec>;
    public constructor(param0: string[]);
    public constructor(param0: string[], param1: number[], param2: number, param3: number);
    public constructor(param0: string[], param1: number[], param2: number);
    public clearPassword(): void;
    public getPassword(): string[];
    public getSalt(): number[];
    public getIterationCount(): number;
    public getKeyLength(): number;
}
