import MediaCodec from '../../../android/media/MediaCodec';
import Class from '../../../java/lang/Class';
export default interface OnFirstTunnelFrameReadyListener {
    onFirstTunnelFrameReady(param0: MediaCodec): void;
}
