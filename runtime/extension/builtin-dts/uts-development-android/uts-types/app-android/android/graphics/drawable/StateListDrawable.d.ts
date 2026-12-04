import DrawableContainer from '../../../android/graphics/drawable/DrawableContainer';
import AttributeSet from '../../../android/util/AttributeSet';
import Class from '../../../java/lang/Class';
import DrawableContainerState from '../../../android/graphics/drawable/DrawableContainer/DrawableContainerState';
import Theme from '../../../android/content/res/Resources/Theme';
import Drawable from '../../../android/graphics/drawable/Drawable';
import Resources from '../../../android/content/res/Resources';
import XmlPullParser from '../../../org/xmlpull/v1/XmlPullParser';
export default class StateListDrawable extends DrawableContainer {
    public static class: Class<StateListDrawable>;
    public constructor();
    public isStateful(): boolean;
    protected setConstantState(param0: DrawableContainerState): void;
    public getStateSet(param0: number): number[];
    public findStateDrawableIndex(param0: number[]): number;
    public mutate(): Drawable;
    public inflate(param0: Resources, param1: XmlPullParser, param2: AttributeSet, param3: Theme): void;
    public getStateDrawable(param0: number): Drawable;
    protected onStateChange(param0: number[]): boolean;
    public inflate(param0: Resources, param1: XmlPullParser, param2: AttributeSet): void;
    public applyTheme(param0: Theme): void;
    public hasFocusStateSpecified(): boolean;
    public getStateCount(): number;
    public addState(param0: number[], param1: Drawable): void;
}
