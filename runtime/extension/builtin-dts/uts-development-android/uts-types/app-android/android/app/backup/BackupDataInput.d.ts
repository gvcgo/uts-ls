import Class from '../../../java/lang/Class';
export default class BackupDataInput {
    public static class: Class<BackupDataInput>;
    public constructor();
    public skipEntityData(): void;
    public getKey(): string;
    protected finalize(): void;
    public readEntityData(param0: number[], param1: number, param2: number): number;
    public getDataSize(): number;
    public readNextHeader(): boolean;
}
