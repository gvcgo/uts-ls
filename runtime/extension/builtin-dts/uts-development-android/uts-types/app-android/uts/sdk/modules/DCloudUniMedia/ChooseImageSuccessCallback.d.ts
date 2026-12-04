import Object from '../../../../java/lang/Object';
import Class from '../../../../java/lang/Class';
export default class ChooseImageSuccessCallback extends io.dcloud.uts.UTSObject {
    public static class: Class<ChooseImageSuccessCallback>;
    public constructor(param0: string, param1: string, param2: io.dcloud.uts.UTSArray, param3: Object);
    public getErrSubject(): string;
    public getTempFilePaths(): io.dcloud.uts.UTSArray;
    public getTempFiles(): Object;
    public setErrMsg(param0: string): void;
    public setTempFilePaths(param0: io.dcloud.uts.UTSArray): void;
    public setErrSubject(param0: string): void;
    public setTempFiles(param0: Object): void;
    public getErrMsg(): string;
}
