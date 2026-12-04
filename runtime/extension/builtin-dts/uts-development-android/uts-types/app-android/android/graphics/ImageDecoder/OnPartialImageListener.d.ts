import DecodeException from '../../../android/graphics/ImageDecoder/DecodeException';
import Class from '../../../java/lang/Class';
export default interface OnPartialImageListener {
    onPartialImage(param0: DecodeException): boolean;
}
