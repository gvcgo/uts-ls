import Class from '../../../java/lang/Class';
import DrmManagerClient from '../../../android/drm/DrmManagerClient';
import DrmInfoEvent from '../../../android/drm/DrmInfoEvent';
export default interface OnInfoListener {
    onInfo(param0: DrmManagerClient, param1: DrmInfoEvent): void;
}
