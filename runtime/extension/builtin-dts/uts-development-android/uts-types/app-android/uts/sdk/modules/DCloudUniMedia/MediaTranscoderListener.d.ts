import ChooseVideoOptions from '../../../../uts/sdk/modules/DCloudUniMedia/ChooseVideoOptions';
import Class from '../../../../java/lang/Class';
import Exception from '../../../../java/lang/Exception';
export default class MediaTranscoderListener implements io.dcloud.uts.androidtranscoder.MediaTranscoder.Listener {
    public static class: Class<MediaTranscoderListener>;
    public constructor(param0: ChooseVideoOptions, param1: string, param2: string);
    public getOption(): ChooseVideoOptions;
    public onTranscodeCompleted(): void;
    public setInPath(param0: string): void;
    public deleteInPath(): void;
    public getOutPath(): string;
    public onTranscodeProgress(param0: number): void;
    public onTranscodeCanceled(): void;
    public setOption(param0: ChooseVideoOptions): void;
    public onTranscodeFailed(param0: Exception): void;
    public setOutPath(param0: string): void;
    public getInPath(): string;
}
