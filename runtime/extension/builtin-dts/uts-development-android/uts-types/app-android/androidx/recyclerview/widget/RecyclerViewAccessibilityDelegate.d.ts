import Bundle from '../../../android/os/Bundle';
import View from '../../../android/view/View';
import AccessibilityDelegateCompat from '../../../androidx/core/view/AccessibilityDelegateCompat';
import Class from '../../../java/lang/Class';
import AccessibilityNodeInfoCompat from '../../../androidx/core/view/accessibility/AccessibilityNodeInfoCompat';
import RecyclerView from '../../../androidx/recyclerview/widget/RecyclerView';
import AccessibilityEvent from '../../../android/view/accessibility/AccessibilityEvent';
import ItemDelegate from '../../../androidx/recyclerview/widget/RecyclerViewAccessibilityDelegate/ItemDelegate';
export default class RecyclerViewAccessibilityDelegate extends AccessibilityDelegateCompat {
    public static class: Class<RecyclerViewAccessibilityDelegate>;
    public mRecyclerView: RecyclerView;
    public constructor(param0: RecyclerView);
    public onInitializeAccessibilityNodeInfo(param0: View, param1: AccessibilityNodeInfoCompat): void;
    public getItemDelegate(): AccessibilityDelegateCompat;
    public shouldIgnore(): boolean;
    public performAccessibilityAction(param0: View, param1: number, param2: Bundle): boolean;
    public onInitializeAccessibilityEvent(param0: View, param1: AccessibilityEvent): void;
}
