import AttributeSet from '../../../android/util/AttributeSet';
import Canvas from '../../../android/graphics/Canvas';
import Class from '../../../java/lang/Class';
import Theme from '../../../android/content/res/Resources/Theme';
import DrawableWrapper from '../../../android/graphics/drawable/DrawableWrapper';
import Resources from '../../../android/content/res/Resources';
import XmlPullParser from '../../../org/xmlpull/v1/XmlPullParser';
export default class RotateDrawable extends DrawableWrapper {
    public static class: Class<RotateDrawable>;
    public constructor();
    public isPivotXRelative(): boolean;
    public setPivotX(param0: number): void;
    public isPivotYRelative(): boolean;
    public setPivotXRelative(param0: boolean): void;
    public draw(param0: Canvas): void;
    public setPivotY(param0: number): void;
    public setToDegrees(param0: number): void;
    public getToDegrees(): number;
    public setPivotYRelative(param0: boolean): void;
    protected onLevelChange(param0: number): boolean;
    public inflate(param0: Resources, param1: XmlPullParser, param2: AttributeSet, param3: Theme): void;
    public getPivotX(): number;
    public inflate(param0: Resources, param1: XmlPullParser, param2: AttributeSet): void;
    public applyTheme(param0: Theme): void;
    public setFromDegrees(param0: number): void;
    public getFromDegrees(): number;
    public getPivotY(): number;
}
