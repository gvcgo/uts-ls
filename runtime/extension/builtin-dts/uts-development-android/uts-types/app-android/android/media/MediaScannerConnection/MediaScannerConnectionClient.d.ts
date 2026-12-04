import OnScanCompletedListener from '../../../android/media/MediaScannerConnection/OnScanCompletedListener';
import Class from '../../../java/lang/Class';
export default interface MediaScannerConnectionClient extends OnScanCompletedListener {
    onMediaScannerConnected(): void;
}
