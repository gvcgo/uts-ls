import Context from '../../../android/content/Context';
import ComponentName from '../../../android/content/ComponentName';
import Service from '../../../android/app/Service';
import Intent from '../../../android/content/Intent';
import ControlAction from '../../../android/service/controls/actions/ControlAction';
import Control from '../../../android/service/controls/Control';
import IBinder from '../../../android/os/IBinder';
import Consumer from '../../../java/util/function/Consumer';
import List from '../../../java/util/List';
import Publisher from '../../../java/util/concurrent/Flow/Publisher';
import Class from '../../../java/lang/Class';
export default class ControlsProviderService extends Service {
    public static class: Class<ControlsProviderService>;
    public static TAG: string;
    public static SERVICE_CONTROLS: string;
    public constructor();
    public createPublisherForSuggested(): Publisher<any>;
    public performControlAction(param0: string, param1: ControlAction, param2: Consumer<any>): void;
    public createPublisherForAllAvailable(): Publisher<any>;
    public createPublisherFor(param0: List<any>): Publisher<any>;
    public onBind(param0: Intent): IBinder;
    public onUnbind(param0: Intent): boolean;
    public static requestAddControl(param0: Context, param1: ComponentName, param2: Control): void;
}
