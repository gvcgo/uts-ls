import DownloadDBController from '../../../../../com/dcloud/android/downloader/db/DownloadDBController';
import DownloadResponse from '../../../../../com/dcloud/android/downloader/core/DownloadResponse';
import Handler from '../../../../../android/os/Handler';
import DownloadException from '../../../../../com/dcloud/android/downloader/exception/DownloadException';
import Class from '../../../../../java/lang/Class';
import DownloadInfo from '../../../../../com/dcloud/android/downloader/domain/DownloadInfo';
export default class DownloadResponseImpl implements DownloadResponse {
    public static class: Class<DownloadResponseImpl>;
    public constructor(param0: DownloadDBController);
    public onStatusChanged(param0: DownloadInfo): void;
    public handleException(param0: DownloadException): void;
}
