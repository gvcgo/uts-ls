import Bitmap from '../../../../../android/graphics/Bitmap';
import ImageDecodingInfo from '../../../../../com/nostra13/dcloudimageloader/core/decode/ImageDecodingInfo';
import Class from '../../../../../java/lang/Class';
export default interface ImageDecoder {
    decode(param0: ImageDecodingInfo): Bitmap;
}
