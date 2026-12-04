import ByteString from '../../../dc/squareup/okio/ByteString';
import BufferedSink from '../../../dc/squareup/okio/BufferedSink';
import Part from '../../../dc/squareup/okhttp3/MultipartBody/Part';
import List from '../../../java/util/List';
import Builder from '../../../dc/squareup/okhttp3/MultipartBody/Builder';
import RequestBody from '../../../dc/squareup/okhttp3/RequestBody';
import MediaType from '../../../dc/squareup/okhttp3/MediaType';
import StringBuilder from '../../../java/lang/StringBuilder';
import Class from '../../../java/lang/Class';
export default class MultipartBody extends RequestBody {
    public static class: Class<MultipartBody>;
    public static PARALLEL: MediaType;
    public static MIXED: MediaType;
    public static FORM: MediaType;
    public static ALTERNATIVE: MediaType;
    public static DIGEST: MediaType;
    static Builder: typeof Builder;
    static Part: typeof Part;
    public constructor(param0: ByteString, param1: MediaType, param2: List<any>);
    public type(): MediaType;
    public writeTo(param0: BufferedSink): void;
    public contentLength(): number;
    public boundary(): string;
    public part(param0: number): Part;
    public contentType(): MediaType;
    public size(): number;
    public parts(): List<any>;
    public static appendQuotedString(param0: StringBuilder, param1: string): StringBuilder;
}
