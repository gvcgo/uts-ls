import MainThreadCallback from '../../../androidx/recyclerview/widget/ThreadUtil/MainThreadCallback';
import ThreadUtil from '../../../androidx/recyclerview/widget/ThreadUtil';
import BackgroundCallback from '../../../androidx/recyclerview/widget/ThreadUtil/BackgroundCallback';
import Class from '../../../java/lang/Class';
export default class MessageThreadUtil<T> implements ThreadUtil {
    public static class: Class<MessageThreadUtil<any>>;
    public constructor();
    public getMainThreadProxy(param0: MainThreadCallback<any>): MainThreadCallback<any>;
    public getBackgroundProxy(param0: BackgroundCallback<any>): BackgroundCallback<any>;
}
