import MediaProjection from '../../../android/media/projection/MediaProjection';
import Intent from '../../../android/content/Intent';
import Class from '../../../java/lang/Class';
export default class MediaProjectionManager {
    public static class: Class<MediaProjectionManager>;
    public constructor();
    public createScreenCaptureIntent(): Intent;
    public getMediaProjection(param0: number, param1: Intent): MediaProjection;
}
