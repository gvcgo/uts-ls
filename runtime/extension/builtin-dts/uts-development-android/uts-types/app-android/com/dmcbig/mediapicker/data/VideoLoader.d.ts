import Context from '../../../../android/content/Context';
import Bundle from '../../../../android/os/Bundle';
import DataCallback from '../../../../com/dmcbig/mediapicker/data/DataCallback';
import LoaderM from '../../../../com/dmcbig/mediapicker/data/LoaderM';
import LoaderCallbacks from '../../../../android/app/LoaderManager/LoaderCallbacks';
import Loader from '../../../../android/content/Loader';
import Object from '../../../../java/lang/Object';
import Class from '../../../../java/lang/Class';
export default class VideoLoader extends LoaderM implements LoaderCallbacks {
    public static class: Class<VideoLoader>;
    public mContext: Context;
    public mLoader: DataCallback;
    public MEDIA_PROJECTION: string[];
    public constructor(param0: Context, param1: DataCallback);
    public onCreateLoader(param0: number, param1: Bundle): Loader<any>;
    public onLoadFinished(param0: Loader<any>, param1: Object): void;
    public onLoaderReset(param0: Loader<any>): void;
}
