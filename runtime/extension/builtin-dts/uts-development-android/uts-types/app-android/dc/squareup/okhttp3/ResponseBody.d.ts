import ByteString from '../../../dc/squareup/okio/ByteString';
import BufferedSource from '../../../dc/squareup/okio/BufferedSource';
import Reader from '../../../java/io/Reader';
import Charset from '../../../java/nio/charset/Charset';
import MediaType from '../../../dc/squareup/okhttp3/MediaType';
import Closeable from '../../../java/io/Closeable';
import Class from '../../../java/lang/Class';
import InputStream from '../../../java/io/InputStream';
export default class ResponseBody implements Closeable {
    public static class: Class<ResponseBody>;
    public constructor();
    public close(): void;
    public source(): BufferedSource;
    public charStream(): Reader;
    public contentLength(): number;
    public bytes(): number[];
    public contentType(): MediaType;
    public byteStream(): InputStream;
    public string(): string;
    public static create(param0: MediaType, param1: string): ResponseBody;
    public static create(param0: MediaType, param1: ByteString): ResponseBody;
    public static create(param0: MediaType, param1: number[]): ResponseBody;
    public static create(param0: MediaType, param1: number, param2: BufferedSource): ResponseBody;
}
