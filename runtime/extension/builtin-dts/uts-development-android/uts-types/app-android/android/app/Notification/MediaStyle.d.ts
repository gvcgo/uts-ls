import Style from '../../../android/app/Notification/Style';
import Builder from '../../../android/app/Notification/Builder';
import Token from '../../../android/media/session/MediaSession/Token';
import Class from '../../../java/lang/Class';
export default class MediaStyle extends Style {
    public static class: Class<MediaStyle>;
    public constructor(param0: Builder);
    public constructor();
    public setMediaSession(param0: Token): MediaStyle;
    public setShowActionsInCompactView(param0: number[]): MediaStyle;
}
