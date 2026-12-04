import AttributeSet from '../../../android/util/AttributeSet';
import StateListDrawable from '../../../android/graphics/drawable/StateListDrawable';
import Class from '../../../java/lang/Class';
import Theme from '../../../android/content/res/Resources/Theme';
import DrawableContainerState from '../../../android/graphics/drawable/DrawableContainer/DrawableContainerState';
import Drawable from '../../../android/graphics/drawable/Drawable';
import Resources from '../../../android/content/res/Resources';
import XmlPullParser from '../../../org/xmlpull/v1/XmlPullParser';
export default class AnimatedStateListDrawable extends StateListDrawable {
    public static class: Class<AnimatedStateListDrawable>;
    public constructor();
    public addState(param0: number[], param1: Drawable, param2: number): void;
    public inflate(param0: Resources, param1: XmlPullParser, param2: AttributeSet, param3: Theme): void;
    public isStateful(): boolean;
    protected onStateChange(param0: number[]): boolean;
    public inflate(param0: Resources, param1: XmlPullParser, param2: AttributeSet): void;
    public addTransition<T>(param0: number, param1: number, param2: Drawable, param3: boolean): void;
    public applyTheme(param0: Theme): void;
    public jumpToCurrentState(): void;
    protected setConstantState(param0: DrawableContainerState): void;
    public mutate(): Drawable;
    public setVisible(param0: boolean, param1: boolean): boolean;
}
