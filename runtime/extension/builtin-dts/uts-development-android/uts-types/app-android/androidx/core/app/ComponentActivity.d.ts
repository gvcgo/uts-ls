import ExtraData from '../../../androidx/core/app/ComponentActivity/ExtraData';
import KeyEvent from '../../../android/view/KeyEvent';
import Bundle from '../../../android/os/Bundle';
import Component from '../../../androidx/core/view/KeyEventDispatcher/Component';
import PersistableBundle from '../../../android/os/PersistableBundle';
import Class from '../../../java/lang/Class';
import Activity from '../../../android/app/Activity';
import SimpleArrayMap from '../../../androidx/collection/SimpleArrayMap';
export default class ComponentActivity extends Activity implements androidx.lifecycle.LifecycleOwner, Component {
    public static class: Class<ComponentActivity>;
    static ExtraData: typeof ExtraData;
    public constructor();
    public dispatchKeyEvent(param0: KeyEvent): boolean;
    protected onCreate(param0: Bundle): void;
    public putExtraData(param0: ExtraData): void;
    public dispatchKeyShortcutEvent(param0: KeyEvent): boolean;
    public getExtraData<T>(param0: Class<any>): ExtraData;
    public onSaveInstanceState(param0: Bundle, param1: PersistableBundle): void;
    public onCreate(param0: Bundle, param1: PersistableBundle): void;
    public getLifecycle(): androidx.lifecycle.Lifecycle;
    public superDispatchKeyEvent(param0: KeyEvent): boolean;
    protected onSaveInstanceState(param0: Bundle): void;
}
