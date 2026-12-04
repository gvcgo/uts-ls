import Bundle from '../../../../android/os/Bundle';
import CharSequence from '../../../../java/lang/CharSequence';
import Class from '../../../../java/lang/Class';
import TvTrackInfo from '../../../../android/media/tv/TvTrackInfo';
export default class Builder {
    public static class: Class<Builder>;
    public constructor(param0: number, param1: string);
    public setAudioSampleRate(param0: number): Builder;
    public setEncrypted(param0: boolean): Builder;
    public setVideoActiveFormatDescription(param0: number): Builder;
    public setSpokenSubtitle(param0: boolean): Builder;
    public setAudioDescription(param0: boolean): Builder;
    public setExtra(param0: Bundle): Builder;
    public setVideoHeight(param0: number): Builder;
    public setVideoFrameRate(param0: number): Builder;
    public setVideoWidth(param0: number): Builder;
    public setHardOfHearing(param0: boolean): Builder;
    public build(): TvTrackInfo;
    public setAudioChannelCount(param0: number): Builder;
    public setDescription(param0: CharSequence): Builder;
    public setEncoding(param0: string): Builder;
    public setLanguage(param0: string): Builder;
    public setVideoPixelAspectRatio(param0: number): Builder;
}
