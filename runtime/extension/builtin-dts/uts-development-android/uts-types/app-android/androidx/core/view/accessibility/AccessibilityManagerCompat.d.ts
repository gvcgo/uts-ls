import AccessibilityManager from '../../../../android/view/accessibility/AccessibilityManager';
import AccessibilityStateChangeListener from '../../../../androidx/core/view/accessibility/AccessibilityManagerCompat/AccessibilityStateChangeListener';
import List from '../../../../java/util/List';
import TouchExplorationStateChangeListener from '../../../../androidx/core/view/accessibility/AccessibilityManagerCompat/TouchExplorationStateChangeListener';
import Class from '../../../../java/lang/Class';
import AccessibilityStateChangeListenerCompat from '../../../../androidx/core/view/accessibility/AccessibilityManagerCompat/AccessibilityStateChangeListenerCompat';
export default class AccessibilityManagerCompat {
    public static class: Class<AccessibilityManagerCompat>;
    static TouchExplorationStateChangeListener: typeof TouchExplorationStateChangeListener;
    static AccessibilityStateChangeListener: typeof AccessibilityStateChangeListener;
    static AccessibilityStateChangeListenerCompat: typeof AccessibilityStateChangeListenerCompat;
    public static addAccessibilityStateChangeListener(param0: AccessibilityManager, param1: AccessibilityStateChangeListener): boolean;
    public static removeTouchExplorationStateChangeListener(param0: AccessibilityManager, param1: TouchExplorationStateChangeListener): boolean;
    public static isTouchExplorationEnabled(param0: AccessibilityManager): boolean;
    public static getInstalledAccessibilityServiceList(param0: AccessibilityManager): List<any>;
    public static getEnabledAccessibilityServiceList(param0: AccessibilityManager, param1: number): List<any>;
    public static removeAccessibilityStateChangeListener(param0: AccessibilityManager, param1: AccessibilityStateChangeListener): boolean;
    public static addTouchExplorationStateChangeListener(param0: AccessibilityManager, param1: TouchExplorationStateChangeListener): boolean;
}
