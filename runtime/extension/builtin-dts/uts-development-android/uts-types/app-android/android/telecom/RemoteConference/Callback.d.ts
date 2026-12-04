import List from '../../../java/util/List';
import Bundle from '../../../android/os/Bundle';
import RemoteConference from '../../../android/telecom/RemoteConference';
import Class from '../../../java/lang/Class';
import DisconnectCause from '../../../android/telecom/DisconnectCause';
import RemoteConnection from '../../../android/telecom/RemoteConnection';
export default class Callback {
    public static class: Class<Callback>;
    public constructor();
    public onConferenceableConnectionsChanged(param0: RemoteConference, param1: List<any>): void;
    public onConnectionRemoved(param0: RemoteConference, param1: RemoteConnection): void;
    public onConnectionPropertiesChanged(param0: RemoteConference, param1: number): void;
    public onStateChanged(param0: RemoteConference, param1: number, param2: number): void;
    public onDestroyed(param0: RemoteConference): void;
    public onConnectionCapabilitiesChanged(param0: RemoteConference, param1: number): void;
    public onExtrasChanged(param0: RemoteConference, param1: Bundle): void;
    public onConnectionAdded(param0: RemoteConference, param1: RemoteConnection): void;
    public onDisconnected(param0: RemoteConference, param1: DisconnectCause): void;
}
