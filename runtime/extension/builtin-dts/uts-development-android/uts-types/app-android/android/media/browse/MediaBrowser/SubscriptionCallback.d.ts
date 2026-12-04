import List from '../../../../java/util/List';
import Bundle from '../../../../android/os/Bundle';
import Class from '../../../../java/lang/Class';
export default class SubscriptionCallback {
    public static class: Class<SubscriptionCallback>;
    public constructor();
    public onError(param0: string): void;
    public onError(param0: string, param1: Bundle): void;
    public onChildrenLoaded(param0: string, param1: List<any>): void;
    public onChildrenLoaded(param0: string, param1: List<any>, param2: Bundle): void;
}
