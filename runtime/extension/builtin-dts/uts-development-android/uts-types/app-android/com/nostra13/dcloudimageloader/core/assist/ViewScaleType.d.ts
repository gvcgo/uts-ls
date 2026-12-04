import Enum from '../../../../../java/lang/Enum';
import ImageView from '../../../../../android/widget/ImageView';
import Class from '../../../../../java/lang/Class';
export default class ViewScaleType extends Enum {
    public static class: Class<ViewScaleType>;
    public static CROP: ViewScaleType;
    public static FIT_INSIDE: ViewScaleType;
    public static fromImageView(param0: ImageView): ViewScaleType;
    public static values(): ViewScaleType[];
    public static valueOf(param0: string): ViewScaleType;
}
