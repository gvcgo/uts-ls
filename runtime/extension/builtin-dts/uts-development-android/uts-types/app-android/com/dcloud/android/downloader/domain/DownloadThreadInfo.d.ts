import Class from '../../../../../java/lang/Class';
import Serializable from '../../../../../java/io/Serializable';
export default class DownloadThreadInfo implements Serializable {
    public static class: Class<DownloadThreadInfo>;
    public constructor(param0: number, param1: number, param2: string, param3: number, param4: number);
    public constructor();
    public setId(param0: number): void;
    public getThreadId(): number;
    public setStart(param0: number): void;
    public getUri(): string;
    public getDownloadInfoId(): number;
    public setEnd(param0: number): void;
    public getEnd(): number;
    public setProgress(param0: number): void;
    public getId(): number;
    public setUri(param0: string): void;
    public getStart(): number;
    public isThreadDownloadSuccess(): boolean;
    public setDownloadInfoId(param0: number): void;
    public setThreadId(param0: number): void;
    public getProgress(): number;
}
