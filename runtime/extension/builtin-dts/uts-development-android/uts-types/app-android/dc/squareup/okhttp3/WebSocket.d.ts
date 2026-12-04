import ByteString from '../../../dc/squareup/okio/ByteString';
import Request from '../../../dc/squareup/okhttp3/Request';
import Class from '../../../java/lang/Class';
import Factory from '../../../dc/squareup/okhttp3/WebSocket/Factory';
export default interface WebSocket {
    static Factory: typeof Factory;
    send(param0: ByteString): boolean;
    request(): Request;
    send(param0: string): boolean;
    queueSize(): number;
    close(param0: number, param1: string): boolean;
    cancel(): void;
}
