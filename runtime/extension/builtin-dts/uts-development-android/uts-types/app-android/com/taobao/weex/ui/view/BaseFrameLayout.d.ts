import Context from '../../../../../android/content/Context';
import List from '../../../../../java/util/List';
import FrameLayout from '../../../../../android/widget/FrameLayout';
import Canvas from '../../../../../android/graphics/Canvas';
import Class from '../../../../../java/lang/Class';
import Drawable from '../../../../../android/graphics/drawable/Drawable';
export default class BaseFrameLayout extends FrameLayout {
    public static class: Class<BaseFrameLayout>;
    public constructor(param0: Context);
    protected dispatchDrawInterval(param0: Canvas): void;
    public mountFlatGUI(param0: List<any>): void;
    protected dispatchDraw(param0: Canvas): void;
    protected verifyDrawable(param0: Drawable): boolean;
    public unmountFlatGUI(): void;
}
