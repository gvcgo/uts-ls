import SaveCallback from '../../../android/service/autofill/SaveCallback';
import FillEventHistory from '../../../android/service/autofill/FillEventHistory';
import Service from '../../../android/app/Service';
import CancellationSignal from '../../../android/os/CancellationSignal';
import FillRequest from '../../../android/service/autofill/FillRequest';
import Intent from '../../../android/content/Intent';
import FillCallback from '../../../android/service/autofill/FillCallback';
import IBinder from '../../../android/os/IBinder';
import SaveRequest from '../../../android/service/autofill/SaveRequest';
import SavedDatasetsInfoCallback from '../../../android/service/autofill/SavedDatasetsInfoCallback';
import Class from '../../../java/lang/Class';
export default class AutofillService extends Service {
    public static class: Class<AutofillService>;
    public static SERVICE_INTERFACE: string;
    public static SERVICE_META_DATA: string;
    public constructor();
    public onCreate(): void;
    public onConnected(): void;
    public onFillRequest(param0: FillRequest, param1: CancellationSignal, param2: FillCallback): void;
    public onDisconnected(): void;
    public onSaveRequest(param0: SaveRequest, param1: SaveCallback): void;
    public getFillEventHistory(): FillEventHistory;
    public onSavedDatasetsInfoRequest(param0: SavedDatasetsInfoCallback): void;
    public onBind(param0: Intent): IBinder;
}
