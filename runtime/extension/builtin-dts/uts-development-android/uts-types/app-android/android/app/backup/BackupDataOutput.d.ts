import Class from '../../../java/lang/Class';
export default class BackupDataOutput {
    public static class: Class<BackupDataOutput>;
    public constructor();
    public writeEntityHeader(param0: string, param1: number): number;
    public getQuota(): number;
    protected finalize(): void;
    public writeEntityData(param0: number[], param1: number): number;
    public getTransportFlags(): number;
}
