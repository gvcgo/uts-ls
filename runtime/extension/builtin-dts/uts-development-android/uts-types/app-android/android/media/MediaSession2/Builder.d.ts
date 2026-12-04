import Context from '../../../android/content/Context';
import Bundle from '../../../android/os/Bundle';
import Executor from '../../../java/util/concurrent/Executor';
import SessionCallback from '../../../android/media/MediaSession2/SessionCallback';
import Class from '../../../java/lang/Class';
import PendingIntent from '../../../android/app/PendingIntent';
import MediaSession2 from '../../../android/media/MediaSession2';
export default class Builder {
    public static class: Class<Builder>;
    public constructor(param0: Context);
    public setExtras(param0: Bundle): Builder;
    public build(): MediaSession2;
    public setSessionActivity(param0: PendingIntent): Builder;
    public setSessionCallback(param0: Executor, param1: SessionCallback): Builder;
    public setId(param0: string): Builder;
}
