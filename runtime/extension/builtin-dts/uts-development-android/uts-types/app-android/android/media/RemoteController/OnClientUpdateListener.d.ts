import MetadataEditor from '../../../android/media/RemoteController/MetadataEditor';
import Class from '../../../java/lang/Class';
export default interface OnClientUpdateListener {
    onClientChange(param0: boolean): void;
    onClientPlaybackStateUpdate(param0: number, param1: number, param2: number, param3: number): void;
    onClientPlaybackStateUpdate(param0: number): void;
    onClientMetadataUpdate(param0: MetadataEditor): void;
    onClientTransportControlUpdate(param0: number): void;
}
