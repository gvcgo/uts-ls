import Class from '../../../../java/lang/Class';
import Number from '../../../../java/lang/Number';
export default class DownloadFileSuccess extends io.dcloud.uts.UTSObject {
    public static class: Class<DownloadFileSuccess>;
    public constructor(param0: string, param1: Number);
    public setStatusCode(param0: Number): void;
    public getTempFilePath(): string;
    public setTempFilePath(param0: string): void;
    public getStatusCode(): Number;
}
