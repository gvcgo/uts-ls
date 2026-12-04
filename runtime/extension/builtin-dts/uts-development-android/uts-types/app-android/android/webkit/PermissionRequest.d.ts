import Uri from '../../android/net/Uri';
import Class from '../../java/lang/Class';
export default class PermissionRequest {
    public static class: Class<PermissionRequest>;
    public static RESOURCE_PROTECTED_MEDIA_ID: string;
    public static RESOURCE_MIDI_SYSEX: string;
    public static RESOURCE_VIDEO_CAPTURE: string;
    public static RESOURCE_AUDIO_CAPTURE: string;
    public constructor();
    public grant(param0: string[]): void;
    public getOrigin(): Uri;
    public getResources(): string[];
    public deny(): void;
}
