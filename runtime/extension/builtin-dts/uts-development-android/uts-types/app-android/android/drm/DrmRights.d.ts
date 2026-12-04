import ProcessedData from '../../android/drm/ProcessedData';
import Class from '../../java/lang/Class';
import File from '../../java/io/File';
export default class DrmRights {
    public static class: Class<DrmRights>;
    public constructor(param0: File, param1: string);
    public constructor(param0: string, param1: string);
    public constructor(param0: string, param1: string, param2: string, param3: string);
    public constructor(param0: string, param1: string, param2: string);
    public constructor(param0: ProcessedData, param1: string);
    public getAccountId(): string;
    public getData(): number[];
    public getMimeType(): string;
    public getSubscriptionId(): string;
}
