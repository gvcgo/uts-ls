import ByteString from '../../../dc/squareup/okio/ByteString';
import BufferedSink from '../../../dc/squareup/okio/BufferedSink';
import File from '../../../java/io/File';
import MediaType from '../../../dc/squareup/okhttp3/MediaType';
import Class from '../../../java/lang/Class';
export default class RequestBody {
    public static class: Class<RequestBody>;
    public constructor();
    public writeTo(param0: BufferedSink): void;
    public contentLength(): number;
    public contentType(): MediaType;
    public static create(param0: MediaType, param1: ByteString): RequestBody;
    public static create(param0: MediaType, param1: number[], param2: number, param3: number): RequestBody;
    public static create(param0: MediaType, param1: number[]): RequestBody;
    public static create(param0: MediaType, param1: string): RequestBody;
    public static createWithBytes(param0: MediaType, param1: number[]): RequestBody;
    public static create(param0: MediaType, param1: File): RequestBody;
}
