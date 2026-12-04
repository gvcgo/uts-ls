import Cloneable from '../../../java/lang/Cloneable';
import Factory from '../../../dc/squareup/okhttp3/Call/Factory';
import Request from '../../../dc/squareup/okhttp3/Request';
import Callback from '../../../dc/squareup/okhttp3/Callback';
import Response from '../../../dc/squareup/okhttp3/Response';
import Class from '../../../java/lang/Class';
import Timeout from '../../../dc/squareup/okio/Timeout';
export default interface Call extends Cloneable {
    static Factory: typeof Factory;
    isExecuted(): boolean;
    request(): Request;
    enqueue(param0: Callback): void;
    isCanceled(): boolean;
    timeout(): Timeout;
    execute(): Response;
    cancel(): void;
    clone(): Call;
}
