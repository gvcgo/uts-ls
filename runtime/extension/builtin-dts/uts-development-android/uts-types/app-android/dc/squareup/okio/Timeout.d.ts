import { TimeUnit } from '../../../java/util/concurrent/TimeUnit';
import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
export default class Timeout {
    public static class: Class<Timeout>;
    public static NONE: Timeout;
    public constructor();
    public clearTimeout(): Timeout;
    public timeoutNanos(): number;
    public deadlineNanoTime(): number;
    public deadlineNanoTime(param0: number): Timeout;
    public waitUntilNotified(param0: Object): void;
    public throwIfReached(): void;
    public timeout(param0: number, param1: TimeUnit): Timeout;
    public hasDeadline(): boolean;
    public clearDeadline(): Timeout;
    public deadline(param0: number, param1: TimeUnit): Timeout;
    public static minTimeout(param0: number, param1: number): number;
}
