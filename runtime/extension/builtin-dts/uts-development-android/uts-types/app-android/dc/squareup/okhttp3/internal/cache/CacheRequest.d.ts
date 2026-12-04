import Sink from '../../../../../dc/squareup/okio/Sink';
import Class from '../../../../../java/lang/Class';
export default interface CacheRequest {
    body(): Sink;
    abort(): void;
}
