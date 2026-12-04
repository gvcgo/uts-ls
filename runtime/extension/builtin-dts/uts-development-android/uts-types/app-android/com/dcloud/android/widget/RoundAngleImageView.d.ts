import Path from '../../../../android/graphics/Path';
import Context from '../../../../android/content/Context';
import AttributeSet from '../../../../android/util/AttributeSet';
import ImageView from '../../../../android/widget/ImageView';
import Canvas from '../../../../android/graphics/Canvas';
import Class from '../../../../java/lang/Class';
export default class RoundAngleImageView extends ImageView {
    public static class: Class<RoundAngleImageView>;
    public path: Path;
    public constructor(param0: Context, param1: AttributeSet);
    protected onDraw(param0: Canvas): void;
}
