import Headers from '../../../../dc/squareup/okhttp3/Headers';
import RequestBody from '../../../../dc/squareup/okhttp3/RequestBody';
import Class from '../../../../java/lang/Class';
export default class Part {
    public static class: Class<Part>;
    public headers: Headers;
    public body: RequestBody;
    public headers(): Headers;
    public body(): RequestBody;
    public static create(param0: Headers, param1: RequestBody): Part;
    public static createFormData(param0: string, param1: string): Part;
    public static create(param0: RequestBody): Part;
    public static createFormData(param0: string, param1: string, param2: RequestBody): Part;
}
