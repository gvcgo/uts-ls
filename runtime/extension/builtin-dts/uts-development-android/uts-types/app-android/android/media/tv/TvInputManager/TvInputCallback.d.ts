import TvInputInfo from '../../../../android/media/tv/TvInputInfo';
import Class from '../../../../java/lang/Class';
export default class TvInputCallback {
    public static class: Class<TvInputCallback>;
    public constructor();
    public onTvInputInfoUpdated(param0: TvInputInfo): void;
    public onInputStateChanged(param0: string, param1: number): void;
    public onInputAdded(param0: string): void;
    public onInputRemoved(param0: string): void;
    public onInputUpdated(param0: string): void;
}
