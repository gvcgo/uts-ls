import TvContentRating from '../../../../android/media/tv/TvContentRating';
import List from '../../../../java/util/List';
import Uri from '../../../../android/net/Uri';
import Class from '../../../../java/lang/Class';
export default class TvInputCallback {
    public static class: Class<TvInputCallback>;
    public constructor();
    public onVideoAvailable(param0: string): void;
    public onVideoSizeChanged(param0: string, param1: number, param2: number): void;
    public onContentBlocked(param0: string, param1: TvContentRating): void;
    public onDisconnected(param0: string): void;
    public onContentAllowed(param0: string): void;
    public onConnectionFailed(param0: string): void;
    public onChannelRetuned(param0: string, param1: Uri): void;
    public onTracksChanged(param0: string, param1: List<any>): void;
    public onTrackSelected(param0: string, param1: number, param2: string): void;
    public onVideoUnavailable(param0: string, param1: number): void;
    public onTimeShiftStatusChanged(param0: string, param1: number): void;
}
