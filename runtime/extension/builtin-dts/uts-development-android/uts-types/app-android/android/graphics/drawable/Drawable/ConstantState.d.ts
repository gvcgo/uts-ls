import Class from '../../../../java/lang/Class';
import Theme from '../../../../android/content/res/Resources/Theme';
import Drawable from '../../../../android/graphics/drawable/Drawable';
import Resources from '../../../../android/content/res/Resources';
export default class ConstantState {
    public static class: Class<ConstantState>;
    public constructor();
    public newDrawable(param0: Resources, param1: Theme): Drawable;
    public canApplyTheme(): boolean;
    public getChangingConfigurations(): number;
    public newDrawable(param0: Resources): Drawable;
    public newDrawable(): Drawable;
}
