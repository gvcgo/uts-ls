import Context from '../../../../android/content/Context';
import Class from '../../../../java/lang/Class';
import Drawable from '../../../../android/graphics/drawable/Drawable';
export default interface Delegate {
    getThemeUpIndicator(): Drawable;
    setActionBarDescription(param0: number): void;
    setActionBarUpIndicator(param0: Drawable, param1: number): void;
    isNavigationVisible(): boolean;
    getActionBarThemedContext(): Context;
}
