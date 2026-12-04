import Class from '../../../java/lang/Class';
export default interface IWXActivityStateListener {
    onActivityDestroy(): void;
    onActivityBack(): boolean;
    onActivityCreate(): void;
    onActivityStop(): void;
    onActivityPause(): void;
    onActivityStart(): void;
    onActivityResume(): void;
}
