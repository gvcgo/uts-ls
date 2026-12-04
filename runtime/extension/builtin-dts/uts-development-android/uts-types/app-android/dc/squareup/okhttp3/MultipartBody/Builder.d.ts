import ByteString from '../../../../dc/squareup/okio/ByteString';
import MultipartBody from '../../../../dc/squareup/okhttp3/MultipartBody';
import List from '../../../../java/util/List';
import Headers from '../../../../dc/squareup/okhttp3/Headers';
import RequestBody from '../../../../dc/squareup/okhttp3/RequestBody';
import MediaType from '../../../../dc/squareup/okhttp3/MediaType';
import Class from '../../../../java/lang/Class';
import Part from '../../../../dc/squareup/okhttp3/MultipartBody/Part';
export default class Builder {
    public static class: Class<Builder>;
    public constructor();
    public constructor(param0: string);
    public addPart(param0: Part): Builder;
    public addPart(param0: Headers, param1: RequestBody): Builder;
    public addFormDataPart(param0: string, param1: string, param2: RequestBody): Builder;
    public setType(param0: MediaType): Builder;
    public build(): MultipartBody;
    public addPart(param0: RequestBody): Builder;
    public addFormDataPart(param0: string, param1: string): Builder;
}
