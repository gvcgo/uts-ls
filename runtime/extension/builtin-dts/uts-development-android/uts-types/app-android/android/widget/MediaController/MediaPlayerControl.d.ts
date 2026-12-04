import Class from '../../../java/lang/Class';
export default interface MediaPlayerControl {
    getCurrentPosition(): number;
    getBufferPercentage(): number;
    canSeekForward(): boolean;
    getAudioSessionId(): number;
    pause(): void;
    canSeekBackward(): boolean;
    getDuration(): number;
    start(): void;
    canPause(): boolean;
    seekTo(param0: number): void;
    isPlaying(): boolean;
}
