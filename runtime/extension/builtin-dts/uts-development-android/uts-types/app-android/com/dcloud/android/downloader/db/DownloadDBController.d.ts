import List from '../../../../../java/util/List';
import DownloadThreadInfo from '../../../../../com/dcloud/android/downloader/domain/DownloadThreadInfo';
import Class from '../../../../../java/lang/Class';
import DownloadInfo from '../../../../../com/dcloud/android/downloader/domain/DownloadInfo';
export default interface DownloadDBController {
    findDownloadedInfoById(param0: number): DownloadInfo;
    createOrUpdate(param0: DownloadInfo): void;
    delete(param0: DownloadInfo): void;
    delete(param0: DownloadThreadInfo): void;
    findAllDownloaded(): List<any>;
    pauseAllDownloading(): void;
    createOrUpdate(param0: DownloadThreadInfo): void;
    findAllDownloading(): List<any>;
}
