import ActionBar from '../../../android/app/ActionBar';
import KeyEvent from '../../../android/view/KeyEvent';
import Component from '../../../androidx/core/view/KeyEventDispatcher/Component';
import Dialog from '../../../android/app/Dialog';
import Field from '../../../java/lang/reflect/Field';
import OnKeyListener from '../../../android/content/DialogInterface/OnKeyListener';
import Callback from '../../../android/view/Window/Callback';
import View from '../../../android/view/View';
import Class from '../../../java/lang/Class';
import Method from '../../../java/lang/reflect/Method';
import Activity from '../../../android/app/Activity';
export default class KeyEventDispatcher {
    public static class: Class<KeyEventDispatcher>;
    static Component: typeof Component;
    public static dispatchKeyEvent(param0: Component, param1: View, param2: Callback, param3: KeyEvent): boolean;
    public static dispatchBeforeHierarchy(param0: View, param1: KeyEvent): boolean;
}
