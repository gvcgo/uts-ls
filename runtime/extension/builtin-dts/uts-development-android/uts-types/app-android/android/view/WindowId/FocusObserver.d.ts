import Class from '../../../java/lang/Class';
import WindowId from '../../../android/view/WindowId';
export default class FocusObserver {
    public static class: Class<FocusObserver>;
    public constructor();
    public onFocusLost(param0: WindowId): void;
    public onFocusGained(param0: WindowId): void;
}
