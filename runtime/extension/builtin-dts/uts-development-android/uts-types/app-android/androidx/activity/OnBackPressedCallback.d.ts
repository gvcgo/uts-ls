import Cancellable from '../../androidx/activity/Cancellable';
import Class from '../../java/lang/Class';
import CopyOnWriteArrayList from '../../java/util/concurrent/CopyOnWriteArrayList';
export default class OnBackPressedCallback {
    public static class: Class<OnBackPressedCallback>;
    public constructor(param0: boolean);
    public remove(): void;
    public removeCancellable(param0: Cancellable): void;
    public addCancellable(param0: Cancellable): void;
    public isEnabled(): boolean;
    public handleOnBackPressed(): void;
    public setEnabled(param0: boolean): void;
}
