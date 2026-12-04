import Throwable from '../../java/lang/Throwable';
import CancellationException from '../../java/util/concurrent/CancellationException';
import Job from '../../kotlinx/coroutines/Job';
import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
import CopyableThrowable from '../../kotlinx/coroutines/CopyableThrowable';
export default class JobCancellationException extends CancellationException implements CopyableThrowable {
    public static class: Class<JobCancellationException>;
    public job: Job;
    public constructor(param0: string, param1: Throwable | undefined, param2: Job);
    public createCopy(): JobCancellationException | undefined;
    public toString(): string;
    public equals(param0: Object | undefined): boolean;
    public fillInStackTrace(): Throwable;
    public createCopy(): Throwable;
    public hashCode(): number;
}
