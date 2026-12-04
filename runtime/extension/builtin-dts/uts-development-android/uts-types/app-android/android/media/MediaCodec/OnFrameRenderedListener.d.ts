import MediaCodec from '../../../android/media/MediaCodec';
import Class from '../../../java/lang/Class';
export default interface OnFrameRenderedListener {
    onFrameRendered(param0: MediaCodec, param1: number, param2: number): void;
}
