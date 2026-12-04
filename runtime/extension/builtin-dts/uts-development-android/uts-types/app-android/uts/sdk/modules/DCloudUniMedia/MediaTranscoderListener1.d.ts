import CompressVideoOptions from '../../../../uts/sdk/modules/DCloudUniMedia/CompressVideoOptions';
import Class from '../../../../java/lang/Class';
import Exception from '../../../../java/lang/Exception';
export default class MediaTranscoderListener1 implements io.dcloud.uts.androidtranscoder.MediaTranscoder.Listener {
    public static class: Class<MediaTranscoderListener1>;
    public constructor(param0: string, param1: string, param2: CompressVideoOptions);
    public onTranscodeCompleted(): void;
    public setInPath(param0: string): void;
    public getOptions(): CompressVideoOptions;
    public getOutPath(): string;
    public setOptions(param0: CompressVideoOptions): void;
    public onTranscodeProgress(param0: number): void;
    public onTranscodeCanceled(): void;
    public onTranscodeFailed(param0: Exception): void;
    public setOutPath(param0: string): void;
    public getInPath(): string;
}
