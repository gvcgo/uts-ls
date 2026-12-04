import Object from '../../java/lang/Object';
import PrintJobId from '../../android/print/PrintJobId';
import Class from '../../java/lang/Class';
import PrintJobInfo from '../../android/print/PrintJobInfo';
export default class PrintJob {
    public static class: Class<PrintJob>;
    public constructor();
    public restart(): void;
    public equals(param0: Object): boolean;
    public isCompleted(): boolean;
    public isCancelled(): boolean;
    public getInfo(): PrintJobInfo;
    public isBlocked(): boolean;
    public isStarted(): boolean;
    public getId(): PrintJobId;
    public isQueued(): boolean;
    public isFailed(): boolean;
    public cancel(): void;
    public hashCode(): number;
}
