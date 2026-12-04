import Service from '../../android/app/Service';
import Intent from '../../android/content/Intent';
import Class from '../../java/lang/Class';
import RemoteViewsFactory from '../../android/widget/RemoteViewsService/RemoteViewsFactory';
import IBinder from '../../android/os/IBinder';
export default class RemoteViewsService extends Service {
    public static class: Class<RemoteViewsService>;
    static RemoteViewsFactory: typeof RemoteViewsFactory;
    public constructor();
    public onGetViewFactory(param0: Intent): RemoteViewsFactory;
    public onBind(param0: Intent): IBinder;
}
