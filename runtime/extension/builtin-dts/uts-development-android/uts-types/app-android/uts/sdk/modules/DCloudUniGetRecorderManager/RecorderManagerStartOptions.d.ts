import DefaultConstructorMarker from '../../../../kotlin/jvm/internal/DefaultConstructorMarker';
import Class from '../../../../java/lang/Class';
import Number from '../../../../java/lang/Number';
export default class RecorderManagerStartOptions extends io.dcloud.uts.UTSObject {
    public static class: Class<RecorderManagerStartOptions>;
    public constructor(param0: Number | undefined, param1: Number | undefined, param2: Number | undefined, param3: Number | undefined, param4: string, param5: Number | undefined);
    public constructor();
    public constructor(param0: Number, param1: Number, param2: Number, param3: Number, param4: string, param5: Number, param6: number, param7: DefaultConstructorMarker);
    public getNumberOfChannels(): Number | undefined;
    public setDuration(param0: Number | undefined): void;
    public setEncodeBitRate(param0: Number | undefined): void;
    public getFrameSize(): Number | undefined;
    public setSampleRate(param0: Number | undefined): void;
    public setFrameSize(param0: Number | undefined): void;
    public setNumberOfChannels(param0: Number | undefined): void;
    public getFormat(): string;
    public getEncodeBitRate(): Number | undefined;
    public getSampleRate(): Number | undefined;
    public setFormat(param0: string): void;
    public getDuration(): Number | undefined;
}
