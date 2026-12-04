import Context from '../../../../android/content/Context';
import Bundle from '../../../../android/os/Bundle';
import ComponentName from '../../../../android/content/ComponentName';
import TvInputInfo from '../../../../android/media/tv/TvInputInfo';
import Class from '../../../../java/lang/Class';
export default class Builder {
    public static class: Class<Builder>;
    public constructor(param0: Context, param1: ComponentName);
    public setCanPauseRecording(param0: boolean): Builder;
    public setCanRecord(param0: boolean): Builder;
    public build(): TvInputInfo;
    public setTunerCount(param0: number): Builder;
    public setExtras(param0: Bundle): Builder;
}
