import MediaType from '../../../../../dc/squareup/okhttp3/MediaType';
import BufferedSource from '../../../../../dc/squareup/okio/BufferedSource';
import Class from '../../../../../java/lang/Class';
import ResponseBody from '../../../../../dc/squareup/okhttp3/ResponseBody';
export default class RealResponseBody extends ResponseBody {
    public static class: Class<RealResponseBody>;
    public constructor(param0: string, param1: number, param2: BufferedSource);
    public contentLength(): number;
    public contentType(): MediaType;
    public source(): BufferedSource;
}
