import Collection from '../../java/util/Collection';
import Handler from '../../android/os/Handler';
import Uri from '../../android/net/Uri';
import Class from '../../java/lang/Class';
export default class ContentObserver {
    public static class: Class<ContentObserver>;
    public constructor(param0: Handler);
    public onChange(param0: boolean): void;
    public dispatchChange(param0: boolean): void;
    public deliverSelfNotifications(): boolean;
    public dispatchChange(param0: boolean, param1: Collection<any>, param2: number): void;
    public dispatchChange(param0: boolean, param1: Uri, param2: number): void;
    public dispatchChange(param0: boolean, param1: Uri): void;
    public onChange(param0: boolean, param1: Uri): void;
    public onChange(param0: boolean, param1: Uri, param2: number): void;
    public onChange(param0: boolean, param1: Collection<any>, param2: number): void;
}
