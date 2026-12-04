import IOException from '../../../../java/io/IOException';
import Class from '../../../../java/lang/Class';
import NetworkDownloadFileListener from '../../../../uts/sdk/modules/DCloudUniNetwork/NetworkDownloadFileListener';
import File from '../../../../java/io/File';
export default class SimpleDownloadCallback implements okhttp3.Callback {
    public static class: Class<SimpleDownloadCallback>;
    public constructor(param0: NetworkDownloadFileListener);
    public setCookie(param0: okhttp3.Response): void;
    public onFailure(param0: okhttp3.Call, param1: IOException): void;
    public getTempFile(): File;
    public onResponse(param0: okhttp3.Call, param1: okhttp3.Response): void;
    public stringSplit(param0: string, param1: string): string[] | undefined;
    public getRealPath(): string;
    public getFile(param0: okhttp3.Response): File;
}
