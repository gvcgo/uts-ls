import ImageInfo from '../../../android/graphics/ImageDecoder/ImageInfo';
import Class from '../../../java/lang/Class';
import Source from '../../../android/graphics/ImageDecoder/Source';
import ImageDecoder from '../../../android/graphics/ImageDecoder';
export default interface OnHeaderDecodedListener {
    onHeaderDecoded(param0: ImageDecoder, param1: ImageInfo, param2: Source): void;
}
