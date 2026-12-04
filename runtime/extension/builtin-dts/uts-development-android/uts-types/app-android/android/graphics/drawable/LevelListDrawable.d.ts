import DrawableContainer from '../../../android/graphics/drawable/DrawableContainer';
import AttributeSet from '../../../android/util/AttributeSet';
import Class from '../../../java/lang/Class';
import Theme from '../../../android/content/res/Resources/Theme';
import DrawableContainerState from '../../../android/graphics/drawable/DrawableContainer/DrawableContainerState';
import Drawable from '../../../android/graphics/drawable/Drawable';
import Resources from '../../../android/content/res/Resources';
import XmlPullParser from '../../../org/xmlpull/v1/XmlPullParser';
export default class LevelListDrawable extends DrawableContainer {
    public static class: Class<LevelListDrawable>;
    public constructor();
    public inflate(param0: Resources, param1: XmlPullParser, param2: AttributeSet, param3: Theme): void;
    public inflate(param0: Resources, param1: XmlPullParser, param2: AttributeSet): void;
    protected setConstantState(param0: DrawableContainerState): void;
    public addLevel(param0: number, param1: number, param2: Drawable): void;
    public mutate(): Drawable;
    protected onLevelChange(param0: number): boolean;
}
