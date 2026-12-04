import Class from '../../../java/lang/Class';
export default class Inflater {
    public static class: Class<Inflater>;
    public constructor();
    public constructor(param0: boolean);
    public needsDictionary(): boolean;
    public getTotalOut(): number;
    public getRemaining(): number;
    public end(): void;
    public getBytesWritten(): number;
    public inflate(param0: number[]): number;
    public finished(): boolean;
    public getBytesRead(): number;
    public setInput(param0: number[], param1: number, param2: number): void;
    public setDictionary(param0: number[]): void;
    public inflate(param0: number[], param1: number, param2: number): number;
    protected finalize(): void;
    public setDictionary(param0: number[], param1: number, param2: number): void;
    public getTotalIn(): number;
    public reset(): void;
    public setInput(param0: number[]): void;
    public needsInput(): boolean;
    public getAdler(): number;
}
