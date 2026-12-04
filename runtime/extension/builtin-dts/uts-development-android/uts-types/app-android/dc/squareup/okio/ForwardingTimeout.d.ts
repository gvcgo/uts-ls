import { TimeUnit } from '../../../java/util/concurrent/TimeUnit';
import Class from '../../../java/lang/Class';
import Timeout from '../../../dc/squareup/okio/Timeout';
export default class ForwardingTimeout extends Timeout {
    public static class: Class<ForwardingTimeout>;
    public constructor(param0: Timeout);
    public throwIfReached(): void;
    public clearTimeout(): Timeout;
    public setDelegate(param0: Timeout): ForwardingTimeout;
    public timeoutNanos(): number;
    public timeout(param0: number, param1: TimeUnit): Timeout;
    public deadlineNanoTime(): number;
    public deadlineNanoTime(param0: number): Timeout;
    public hasDeadline(): boolean;
    public clearDeadline(): Timeout;
    public delegate(): Timeout;
}
