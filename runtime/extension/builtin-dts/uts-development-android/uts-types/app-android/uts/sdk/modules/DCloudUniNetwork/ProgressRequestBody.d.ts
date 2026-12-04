import Class from '../../../../java/lang/Class';
import UploadProgressListener from '../../../../uts/sdk/modules/DCloudUniNetwork/UploadProgressListener';
export default class ProgressRequestBody extends okhttp3.RequestBody {
    public static class: Class<ProgressRequestBody>;
    public constructor(param0: okhttp3.RequestBody, param1: UploadProgressListener);
    public writeTo(param0: okio.BufferedSink): void;
    public contentLength(): number;
    public contentType(): okhttp3.MediaType;
}
