import List from '../../../java/util/List';
import Builder from '../../../dc/squareup/okhttp3/FormBody/Builder';
import RequestBody from '../../../dc/squareup/okhttp3/RequestBody';
import MediaType from '../../../dc/squareup/okhttp3/MediaType';
import Class from '../../../java/lang/Class';
import BufferedSink from '../../../dc/squareup/okio/BufferedSink';
export default class FormBody extends RequestBody {
    public static class: Class<FormBody>;
    static Builder: typeof Builder;
    public constructor(param0: List<any>, param1: List<any>);
    public value(param0: number): string;
    public encodedValue(param0: number): string;
    public writeTo(param0: BufferedSink): void;
    public name(param0: number): string;
    public contentLength(): number;
    public size(): number;
    public contentType(): MediaType;
    public encodedName(param0: number): string;
}
