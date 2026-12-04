import Class from '../../../../java/lang/Class';
import InputStream from '../../../../java/io/InputStream';
export default class InputStreamRequestBody extends okhttp3.RequestBody {
    public static class: Class<InputStreamRequestBody>;
    public constructor(param0: okhttp3.MediaType, param1: number, param2: InputStream);
    public writeTo(param0: okio.BufferedSink): void;
    public contentLength(): number;
    public contentType(): okhttp3.MediaType;
}
