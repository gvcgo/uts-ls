import DownloadDBController from '../../../../../com/dcloud/android/downloader/db/DownloadDBController';
import List from '../../../../../java/util/List';
import Class from '../../../../../java/lang/Class';
import DownloadInfo from '../../../../../com/dcloud/android/downloader/domain/DownloadInfo';
export default interface DCDownloadManager {
    remove(param0: DownloadInfo): void;
    onDestroy(): void;
    getDownloadById(param0: number): DownloadInfo;
    download(param0: DownloadInfo): void;
    getDownloadDBController(): DownloadDBController;
    findAllDownloaded(): List<any>;
    findAllDownloading(): List<any>;
    resume(param0: DownloadInfo): void;
    pause(param0: DownloadInfo): void;
}
