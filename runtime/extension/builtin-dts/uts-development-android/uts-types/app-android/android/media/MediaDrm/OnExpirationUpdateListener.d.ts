import MediaDrm from '../../../android/media/MediaDrm';
import Class from '../../../java/lang/Class';
export default interface OnExpirationUpdateListener {
    onExpirationUpdate(param0: MediaDrm, param1: number[], param2: number): void;
}
