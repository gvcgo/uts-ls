import ColorStateList from '../../../android/content/res/ColorStateList';
import ImageView from '../../../android/widget/ImageView';
import { Mode } from '../../../android/graphics/PorterDuff/Mode';
import Class from '../../../java/lang/Class';
export default class ImageViewCompat {
    public static class: Class<ImageViewCompat>;
    public static getImageTintList(param0: ImageView): ColorStateList;
    public static setImageTintList(param0: ImageView, param1: ColorStateList): void;
    public static getImageTintMode(param0: ImageView): Mode;
    public static setImageTintMode(param0: ImageView, param1: Mode): void;
}
