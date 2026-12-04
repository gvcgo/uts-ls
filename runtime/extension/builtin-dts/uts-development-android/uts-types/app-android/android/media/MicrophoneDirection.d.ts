import Class from '../../java/lang/Class';
export default interface MicrophoneDirection {
    static MIC_DIRECTION_UNSPECIFIED: number;
    static MIC_DIRECTION_AWAY_FROM_USER: number;
    static MIC_DIRECTION_EXTERNAL: number;
    static MIC_DIRECTION_TOWARDS_USER: number;
    setPreferredMicrophoneDirection(param0: number): boolean;
    setPreferredMicrophoneFieldDimension(param0: number): boolean;
}
