import Class from '../../../java/lang/Class';
import ColorSpace from '../../../android/graphics/ColorSpace';
import Size from '../../../android/util/Size';
export default class ImageInfo {
    public static class: Class<ImageInfo>;
    public isAnimated(): boolean;
    public getMimeType(): string;
    public getColorSpace(): ColorSpace;
    public getSize(): Size;
}
