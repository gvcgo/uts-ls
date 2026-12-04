import Throwable from '../../java/lang/Throwable';
import Class from '../../java/lang/Class';
import RuntimeException from '../../java/lang/RuntimeException';
import CoroutineContext from '../../kotlin/coroutines/CoroutineContext';
export default class DiagnosticCoroutineContextException extends RuntimeException {
    public static class: Class<DiagnosticCoroutineContextException>;
    public constructor(param0: CoroutineContext);
    public getLocalizedMessage(): string;
    public fillInStackTrace(): Throwable;
}
