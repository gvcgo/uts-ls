import MainThreadCallback from '../../../androidx/recyclerview/widget/ThreadUtil/MainThreadCallback';
import BackgroundCallback from '../../../androidx/recyclerview/widget/ThreadUtil/BackgroundCallback';
import Class from '../../../java/lang/Class';
export default interface ThreadUtil<T> {
    static BackgroundCallback: typeof BackgroundCallback;
    static MainThreadCallback: typeof MainThreadCallback;
    getMainThreadProxy(param0: MainThreadCallback<any>): MainThreadCallback<any>;
    getBackgroundProxy(param0: BackgroundCallback<any>): BackgroundCallback<any>;
}
