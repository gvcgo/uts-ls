import FileInfo from '../../../android/telephony/mbms/FileInfo';
import Class from '../../../java/lang/Class';
import DownloadRequest from '../../../android/telephony/mbms/DownloadRequest';
export default class DownloadProgressListener {
    public static class: Class<DownloadProgressListener>;
    public constructor();
    public onProgressUpdated(param0: DownloadRequest, param1: FileInfo, param2: number, param3: number, param4: number, param5: number): void;
}
