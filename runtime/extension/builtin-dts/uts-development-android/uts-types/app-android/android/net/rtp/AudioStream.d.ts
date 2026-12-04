import InetAddress from '../../../java/net/InetAddress';
import RtpStream from '../../../android/net/rtp/RtpStream';
import AudioCodec from '../../../android/net/rtp/AudioCodec';
import AudioGroup from '../../../android/net/rtp/AudioGroup';
import Class from '../../../java/lang/Class';
export default class AudioStream extends RtpStream {
    public static class: Class<AudioStream>;
    public constructor(param0: InetAddress);
    public isBusy(): boolean;
    public getCodec(): AudioCodec;
    public join(param0: AudioGroup): void;
    public setCodec(param0: AudioCodec): void;
    public getGroup(): AudioGroup;
    public setDtmfType(param0: number): void;
    public getDtmfType(): number;
}
