import MediaFormat from '../../../android/media/MediaFormat';
import DrmInitData from '../../../android/media/DrmInitData';
import Class from '../../../java/lang/Class';
export default class TrackData {
    public static class: Class<TrackData>;
    public drmInitData: DrmInitData;
    public mediaFormat: MediaFormat;
}
