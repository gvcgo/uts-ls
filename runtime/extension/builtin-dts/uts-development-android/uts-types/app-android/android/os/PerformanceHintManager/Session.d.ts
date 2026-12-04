import Closeable from '../../../java/io/Closeable';
import Class from '../../../java/lang/Class';
export default class Session implements Closeable {
    public static class: Class<Session>;
    public constructor();
    public reportActualWorkDuration(param0: number): void;
    public updateTargetWorkDuration(param0: number): void;
    public close(): void;
}
