import MediaColumns from '../../../android/provider/MediaStore/MediaColumns';
import Class from '../../../java/lang/Class';
export default interface DownloadColumns extends MediaColumns {
    static REFERER_URI: string;
    static DOWNLOAD_URI: string;
}
