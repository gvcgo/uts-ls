import FileServiceInfo from '../../../../android/telephony/mbms/FileServiceInfo';
import Uri from '../../../../android/net/Uri';
import Intent from '../../../../android/content/Intent';
import Class from '../../../../java/lang/Class';
import DownloadRequest from '../../../../android/telephony/mbms/DownloadRequest';
export default class Builder {
    public static class: Class<Builder>;
    public constructor(param0: Uri, param1: Uri);
    public setSubscriptionId(param0: number): Builder;
    public setServiceInfo(param0: FileServiceInfo): Builder;
    public build(): DownloadRequest;
    public setAppIntent(param0: Intent): Builder;
    public static fromSerializedRequest(param0: number[]): Builder;
    public static fromDownloadRequest(param0: DownloadRequest): Builder;
}
