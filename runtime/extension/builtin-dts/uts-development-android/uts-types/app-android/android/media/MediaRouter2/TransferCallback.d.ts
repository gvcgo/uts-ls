import MediaRoute2Info from '../../../android/media/MediaRoute2Info';
import RoutingController from '../../../android/media/MediaRouter2/RoutingController';
import Class from '../../../java/lang/Class';
export default class TransferCallback {
    public static class: Class<TransferCallback>;
    public constructor();
    public onTransferFailure(param0: MediaRoute2Info): void;
    public onTransfer(param0: RoutingController, param1: RoutingController): void;
    public onStop(param0: RoutingController): void;
}
