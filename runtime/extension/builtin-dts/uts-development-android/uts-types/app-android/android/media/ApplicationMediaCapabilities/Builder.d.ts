import ApplicationMediaCapabilities from '../../../android/media/ApplicationMediaCapabilities';
import Class from '../../../java/lang/Class';
export default class Builder {
    public static class: Class<Builder>;
    public constructor();
    public addUnsupportedHdrType(param0: string): Builder;
    public addUnsupportedVideoMimeType(param0: string): Builder;
    public build(): ApplicationMediaCapabilities;
    public addSupportedVideoMimeType(param0: string): Builder;
    public addSupportedHdrType(param0: string): Builder;
}
