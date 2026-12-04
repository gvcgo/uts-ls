import FileInfo from '../../../android/telephony/mbms/FileInfo';
import Class from '../../../java/lang/Class';
import DownloadRequest from '../../../android/telephony/mbms/DownloadRequest';
export default class DownloadStatusListener {
    public static class: Class<DownloadStatusListener>;
    public constructor();
    public onStatusUpdated(param0: DownloadRequest, param1: FileInfo, param2: number): void;
}
