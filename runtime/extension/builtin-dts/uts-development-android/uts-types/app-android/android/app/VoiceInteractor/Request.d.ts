import Context from '../../../android/content/Context';
import Class from '../../../java/lang/Class';
import Activity from '../../../android/app/Activity';
export default class Request {
    public static class: Class<Request>;
    public constructor();
    public toString(): string;
    public getName(): string;
    public getContext(): Context;
    public onAttached(param0: Activity): void;
    public getActivity(): Activity;
    public onDetached(): void;
    public cancel(): void;
    public onCancel(): void;
}
