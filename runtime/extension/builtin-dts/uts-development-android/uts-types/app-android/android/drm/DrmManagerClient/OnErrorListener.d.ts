import DrmErrorEvent from '../../../android/drm/DrmErrorEvent';
import Class from '../../../java/lang/Class';
import DrmManagerClient from '../../../android/drm/DrmManagerClient';
export default interface OnErrorListener {
    onError(param0: DrmManagerClient, param1: DrmErrorEvent): void;
}
