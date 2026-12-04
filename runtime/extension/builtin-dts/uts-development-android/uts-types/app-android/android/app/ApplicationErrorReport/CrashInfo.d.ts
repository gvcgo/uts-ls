import Throwable from '../../../java/lang/Throwable';
import Class from '../../../java/lang/Class';
import Printer from '../../../android/util/Printer';
import Parcel from '../../../android/os/Parcel';
export default class CrashInfo {
    public static class: Class<CrashInfo>;
    public exceptionClassName: string;
    public throwFileName: string;
    public throwClassName: string;
    public stackTrace: string;
    public exceptionMessage: string;
    public throwMethodName: string;
    public throwLineNumber: number;
    public constructor();
    public constructor(param0: Parcel);
    public constructor(param0: Throwable);
    public dump(param0: Printer, param1: string): void;
    public writeToParcel(param0: Parcel, param1: number): void;
}
